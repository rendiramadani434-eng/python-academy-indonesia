declare global {
  interface Window {
    loadPyodide: (config?: { indexURL?: string }) => Promise<any>;
    pyodideInstance?: any;
  }
}

let pyodidePromise: Promise<any> | null = null;

export async function getPyodideInstance(): Promise<any> {
  if (window.pyodideInstance) {
    return window.pyodideInstance;
  }

  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      if (typeof window.loadPyodide !== 'function') {
        throw new Error(
          'Pyodide belum dimuat. Pastikan koneksi internet aktif untuk mengunduh runtime WebAssembly Pyodide.'
        );
      }
      const pyodide = await window.loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.1/full/',
      });
      window.pyodideInstance = pyodide;
      return pyodide;
    })();
  }

  return pyodidePromise;
}

export interface PyodideResult {
  stdout: string;
  stderr: string;
  resultValue: any;
  error: string | null;
  executionTimeMs: number;
}

export async function executePythonCode(
  code: string,
  inputValues: string[] = []
): Promise<PyodideResult> {
  const startTime = performance.now();
  let stdoutMessages: string[] = [];
  let stderrMessages: string[] = [];

  try {
    const pyodide = await getPyodideInstance();

    // Prepare input buffer simulation
    let inputIndex = 0;
    const inputHandler = () => {
      if (inputIndex < inputValues.length) {
        return inputValues[inputIndex++];
      }
      return '';
    };

    // Redirect stdout and stderr
    pyodide.setStdout({
      batched: (text: string) => {
        stdoutMessages.push(text);
      },
    });

    pyodide.setStderr({
      batched: (text: string) => {
        stderrMessages.push(text);
      },
    });

    // Provide custom input function for Python input()
    pyodide.globals.set('__custom_inputs', inputValues);
    pyodide.globals.set('__input_idx', 0);

    // Overwrite builtin input() in Python to draw from provided inputs
    const setupCode = `
import sys
import io

__inputs_list = list(__custom_inputs) if '__custom_inputs' in globals() else []
__input_pointer = 0

def input(prompt=""):
    global __input_pointer
    if prompt:
        print(prompt, end="")
    if __input_pointer < len(__inputs_list):
        val = str(__inputs_list[__input_pointer])
        __input_pointer += 1
        print(val) # Echo user input
        return val
    return ""
`;

    await pyodide.runPythonAsync(setupCode);

    // Auto load packages if code imports common packages like numpy/math/json/datetime/etc.
    if (code.includes('import numpy') || code.includes('from numpy')) {
      await pyodide.loadPackage('numpy');
    }
    if (code.includes('import pandas') || code.includes('from pandas')) {
      await pyodide.loadPackage('pandas');
    }

    const evalResult = await pyodide.runPythonAsync(code);
    const endTime = performance.now();

    return {
      stdout: stdoutMessages.join('\n'),
      stderr: stderrMessages.join('\n'),
      resultValue: evalResult,
      error: null,
      executionTimeMs: Math.round(endTime - startTime),
    };
  } catch (err: any) {
    const endTime = performance.now();
    let errorMsg = err?.message || String(err);

    // Format common Python error tracebacks for Indonesian beginners
    if (errorMsg.includes('SyntaxError')) {
      errorMsg = `[Kesalahan Sintaks (SyntaxError)]:\nAda kesalahan penulisan kode Python. Periksa tanda kurung, titik dua (:), atau kutipan.\n\nRincian:\n${errorMsg}`;
    } else if (errorMsg.includes('IndentationError')) {
      errorMsg = `[Kesalahan Indentasi (IndentationError)]:\nIndentasi (spasi/tab) di awal baris kode tidak sejajar. Pastikan blok kode di dalam if, for, atau def memiliki 4 spasi.\n\nRincian:\n${errorMsg}`;
    } else if (errorMsg.includes('NameError')) {
      errorMsg = `[Kesalahan Nama (NameError)]:\nNama variabel atau fungsi belum didefinisikan atau salah ketik.\n\nRincian:\n${errorMsg}`;
    } else if (errorMsg.includes('TypeError')) {
      errorMsg = `[Kesalahan Tipe Data (TypeError)]:\nOperasi dilakukan pada tipe data yang tidak sesuai (misal menjumlahkan angka dan teks).\n\nRincian:\n${errorMsg}`;
    } else if (errorMsg.includes('ValueError')) {
      errorMsg = `[Kesalahan Nilai (ValueError)]:\nNilai yang diberikan ke fungsi tidak sesuai format yang diharapkan.\n\nRincian:\n${errorMsg}`;
    }

    return {
      stdout: stdoutMessages.join('\n'),
      stderr: stderrMessages.join('\n'),
      resultValue: null,
      error: errorMsg,
      executionTimeMs: Math.round(endTime - startTime),
    };
  }
}
