"use client";
import React, { useState, useEffect } from "react";
import "./Visualizer.css";

const Visualizer: React.FC = () => {
  const [array, setArray] = useState<number[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [message, setMessage] = useState<string>("");
  const [isSorting, setIsSorting] = useState<boolean>(false);

  // default animation speed
  const [speed, setSpeed] = useState<number>(200); 

  // delay helper
  const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

  const updateArray = (arr: number[], newColors: string[]) => {
    requestAnimationFrame(() => {
      setArray([...arr]);
      setColors([...newColors]);
    });
  };

  // Generate a new random array
  const generateArray = () => {
    const newArr = Array.from({ length: 15 }, () => Math.floor(Math.random() * 200) + 20);
    setArray(newArr);
    setColors(Array(newArr.length).fill("steelblue"));
    setMessage("");
  };

  useEffect(() => {
    generateArray();
  }, []);

  const resetColors = () => {
    setColors(Array(array.length).fill("steelblue"));
  };

  // --- Bubble Sort ---
  const bubbleSort = async () => {
    setIsSorting(true);
    let arr = [...array];
    let newColors = [...colors];
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        newColors[j] = "yellow";
        newColors[j + 1] = "yellow";
        updateArray(arr, newColors);
        await delay(speed);

        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          updateArray(arr, newColors);
          await delay(speed);
        }

        newColors[j] = "steelblue";
        newColors[j + 1] = "steelblue";
      }
      newColors[arr.length - i - 1] = "green";
    }
    updateArray(arr, newColors); 
    setIsSorting(false);
  };

  // --- Selection Sort ---
  const selectionSort = async () => {
    setIsSorting(true);
    let arr = [...array];
    let newColors = [...colors];

    for (let i = 0; i < arr.length; i++) {
      let minIdx = i;
      newColors[i] = "red";
      updateArray(arr, newColors);

      for (let j = i + 1; j < arr.length; j++) {
        newColors[j] = "yellow";
        updateArray(arr, newColors);
        await delay(speed);
        if (arr[j] < arr[minIdx]){
          newColors[minIdx] = "steelblue";
          minIdx = j;
          newColors[minIdx] = "red";
        }
        newColors[j] = "steelblue";
      }
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      newColors[minIdx] = "steelblue";
      newColors[i] = "green";
      updateArray(arr, newColors);

    }
    updateArray(arr, newColors.fill("green"));
    setIsSorting(false);
  };

  // --- Insertion Sort ---
  const insertionSort = async () => {
    setIsSorting(true);
    let arr = [...array];
    let newColors = [...colors];

    for (let i = 1; i < arr.length; i++) {
      let key = arr[i];
      let j = i - 1;
      newColors[i] = "red";
      while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j];
        newColors[j + 1] = "yellow";
        updateArray(arr, newColors);
        await delay(speed);
        j--;
      }
      arr[j + 1] = key;
      newColors[j + 1] = "steelblue";
      updateArray(arr, newColors);

    }
    updateArray(arr, newColors.fill("green"));
    setIsSorting(false);
  };

  // --- Quick Sort ---
  const quickSort = async () => {
  setIsSorting(true);
  let arr = [...array];
  let newColors = [...colors];
  await quickSortHelper(arr, 0, arr.length - 1, newColors);
  updateArray(arr, newColors.fill("green")); // only this at the end
  setIsSorting(false);
};

const quickSortHelper = async (
  arr: number[],
  low: number,
  high: number,
  newColors: string[]
) => {
  if (low < high) {
    let pi = await partition(arr, low, high, newColors);

    newColors[pi] = "green";
    updateArray(arr, newColors);

    await quickSortHelper(arr, low, pi - 1, newColors);
    await quickSortHelper(arr, pi + 1, high, newColors);
  }
};

  const partition = async (arr: number[], low: number, high: number, newColors:string[]) => {
    let pivot = arr[high];
    newColors[high] = "orange";
    updateArray(arr, newColors);
    await delay(speed);

    let i = low - 1;
    for (let j = low; j < high; j++) {
      newColors[j] = "yellow";
      updateArray(arr, newColors);
      await delay(speed);

      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        newColors[i] = "red";
        newColors[j] = "red";
        updateArray(arr, newColors);
        await delay(speed);
        newColors[i] = "steelblue";
        newColors[j] = "steelblue";
      } 
      else {
        newColors[j] = "steelblue";
      }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    newColors[high] = "steelblue";
    newColors[i + 1] = "green";
    updateArray(arr, newColors);
    await delay(speed);
    return i + 1;
  };

  // --- Merge Sort ---
  const mergeSort = async () => {
    setIsSorting(true);
    let arr = [...array];
    let newColors = [...colors];
    await mergeSortHelper(arr, 0, arr.length - 1, newColors);
    updateArray(arr, newColors.fill("green"));
    setIsSorting(false);
  };

  const mergeSortHelper = async (arr: number[], l: number, r: number,  newColors: string[]) => {
    if (l >= r) return;
    const m = Math.floor((l + r) / 2);
    await mergeSortHelper(arr, l, m, newColors);
    await mergeSortHelper(arr, m + 1, r, newColors);
    await merge(arr, l, m, r, newColors);
  };

  const merge = async (arr: number[], l: number, m: number, r: number, newColors: string[]) => {
    let left = arr.slice(l, m + 1);
    let right = arr.slice(m + 1, r + 1);
    let i = 0, j = 0, k = l;

    while (i < left.length && j < right.length) {
      newColors[k] = "yellow";
      await delay(speed);
      arr[k++] = left[i] <= right[j] ? left[i++] : right[j++];
      updateArray(arr, newColors);
      newColors[k - 1] = "steelblue";
    }
    while (i < left.length) {
      arr[k++] = left[i++];
      newColors[k - 1] = "steelblue";
      updateArray(arr, newColors);
      await delay(speed); 
    }
    while (j < right.length) {
      arr[k++] = right[j++];
      newColors[k - 1] = "steelblue";
      updateArray(arr, newColors);
      await delay(speed); 
    }
    updateArray(arr, newColors);
  };

  // --- Heap Sort ---
  const heapSort = async () => {
    setIsSorting(true);
    let arr = [...array];
    let n = arr.length;
    let newColors = [...colors];

    const heapify = async (n: number, i: number) => {
      let largest = i;
      let l = 2 * i + 1;
      let r = 2 * i + 2;
      newColors[i] = "red";
      if (l < n) newColors[l] = "yellow";
      if (r < n) newColors[r] = "yellow";
      updateArray(arr, newColors);
      await delay(speed);   
      if (l < n && arr[l] > arr[largest]) {
        if (largest !== i) newColors[largest] = "steelblue";
        largest = l;
      }
      if (r < n && arr[r] > arr[largest]) {
        if (largest !== i) newColors[largest] = "steelblue";
        largest = r;
      }
      if (largest !== i) {
        newColors[i] = "steelblue";
        newColors[largest] = "steelblue";
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        updateArray(arr, newColors);
        await delay(speed);
        await heapify(n, largest);
      }
      else {
        newColors[i] = "steelblue";
      }
      if (l < n) newColors[l] = "steelblue";
      if (r < n) newColors[r] = "steelblue";
    };

    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) await heapify(n, i);
    for (let i = n - 1; i > 0; i--) {
      [arr[0], arr[i]] = [arr[i], arr[0]];
      newColors[i] = "green";
      updateArray(arr, newColors);
      await delay(speed);
      await heapify(i, 0);
    }
    newColors[0] = "green";
    updateArray(arr, newColors);
    setIsSorting(false);
  };

  // --- Linear Search ---
  const linearSearch = async (target: number) => {
    setIsSorting(true);
    resetColors();
    let arr = [...array];
    let newColors = [...colors];

    for (let i = 0; i < arr.length; i++) {
      newColors[i] = "yellow";
      updateArray(arr, newColors);   
      await delay(speed);

      if (arr[i] === target) {
        newColors[i] = "green";
        updateArray(arr, newColors);
        setMessage(`Element ${target} found at index ${i}`);
        setIsSorting(false);
        return;
      } 
      else {
        newColors[i] = "lightgray";
        updateArray(arr, newColors); 
      }
    }
    setMessage(`Element ${target} not found`);
    setIsSorting(false);
  };

  // --- Binary Search ---
const binarySearch = async (target: number) => {
  setIsSorting(true);
  let arr = [...array];

  //Ask user before sorting
  if (!arr.every((v, i, a) => i === 0 || a[i - 1] <= v)) {
    const confirmSort = window.confirm("Array is not sorted. Sort automatically?");
    if (confirmSort) {
      arr.sort((a, b) => a - b);
      updateArray(arr, Array(arr.length).fill("steelblue"));
    } else {
      setMessage("❌ Binary Search requires a sorted array!");
      setIsSorting(false);
      return;
    }
  }

  resetColors();
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    // Highlight current search range
    const tempColors = Array(arr.length).fill("steelblue");
    for (let i = left; i <= right; i++) {
      tempColors[i] = "yellow";
    }
    tempColors[mid] = "orange";
    updateArray(arr, tempColors);
    await delay(speed);

    if (arr[mid] === target) {
      const newColors = [...tempColors];
      newColors[mid] = "green";
      updateArray(arr, newColors);
      setMessage(`✅ Element ${target} found at index ${mid}`);
      setIsSorting(false);
      return;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  setMessage(`❌ Element ${target} not found`);
  setIsSorting(false);
};


return (
  <div className="visualizer-container">
    {/* Title */}
    <h1 className="title">Sorting & Searching Visualizer</h1>

    {/* Controls and Speed Slider */}
    <div className="w-full max-w-4xl flex flex-col md:flex-row items-center justify-between gap-4 mb-8">

      {/* Speed Slider */}
      <div className="controls">
        <label>
          Speed:
        </label>
        <input
          type="range"
          min="100"
          max="1000"
          step="100"
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          className="speed-slider"
          disabled={isSorting}
        />
        <span>{speed} ms</span>

        {/* Labels below slider */}
        <div className="slider-labels">
          <span>Slow</span>
          <span>Medium</span>
          <span>Fast</span>
        </div>
      </div>

      {/* Legend */}
      <div className="legend">
        <div className="legend-item"><span className="legend-color" style={{ backgroundColor: "steelblue" }}></span> Default</div>
        <div className="legend-item"><span className="legend-color" style={{ backgroundColor: "yellow" }}></span> Comparing</div>
        <div className="legend-item"><span className="legend-color" style={{ backgroundColor: "red" }}></span> Searching</div>
        <div className="legend-item"><span className="legend-color" style={{ backgroundColor: "green" }}></span> Found / Sorted</div>
        <div className="legend-item"><span className="legend-color" style={{ backgroundColor: "orange" }}></span> Mid (Binary Search)</div>
        <div className="legend-item"><span className="legend-color" style={{ backgroundColor: "lightgray" }}></span> Visited</div>
      </div>
    </div>

    {/* Buttons */}
    <div className="button-group">
      <button onClick={generateArray} disabled={isSorting}>Generate New Array</button>
      <button onClick={bubbleSort} disabled={isSorting}>Bubble Sort</button>
      <button onClick={selectionSort} disabled={isSorting}>Selection Sort</button>
      <button onClick={insertionSort} disabled={isSorting}>Insertion Sort</button>
      <button onClick={quickSort} disabled={isSorting}>Quick Sort</button>
      <button onClick={mergeSort} disabled={isSorting}>Merge Sort</button>
      <button onClick={heapSort} disabled={isSorting}>Heap Sort</button>
      <button
        onClick={
          () => {
            const t = parseInt(prompt("Enter number to search:") || "0");
            linearSearch(t);
          }
        }
        disabled={isSorting}
      >
        Linear Search
      </button>
      <button
        onClick={
          () => {
            const t = parseInt(prompt("Enter number to search:") || "0");             
            binarySearch(t);
          }
        }
        disabled={isSorting}
      >
        Binary Search
      </button>
    </div>

    {/* Bars */}
    <div className="bars">
      {array.map((value, idx) => (          
        <div 
        key={idx} 
        className="bar"
        style={{ 
        height: `${value}px`,
        backgroundColor: colors[idx] || "steelblue",
      }}
      >
      {/* Hide labels if too many bars */}
        {array.length <= 20 && (
          <div 
          className="bar-label" 
          style={{ fontSize: `${Math.max(10, 200 / array.length)}px` }}
          >
            {value}
            </div>
          )}
          </div>
        ))}
    </div> 

  





    {/* Message Display */}
    <p className="message">
      {message}
    </p>
  </div>
  );
};

export default Visualizer;