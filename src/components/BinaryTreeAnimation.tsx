import React, { useState } from "react";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import { TreeNode } from "../@types/shared.types";
import { buildTree } from "../utils/buildTreeFromLevelOrder";
import { sleep } from "../utils/sleep";

function BinaryTreeAnimation() {
  const [input, setInput] = useState("1,2,3");
  const [visited, setVisited] = useState<number[]>([]);
  const [result, setResult] = useState<{ sum: number; time: string } | null>(
    null
  );
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(100); // ms per node
  const [currentMax, setCurrentMax] = useState<number | null>(null);

  async function runDFS(root: TreeNode | null): Promise<number> {
    let maxSum = -Infinity;

    async function dfs(node: TreeNode | null): Promise<number> {
      if (!node) return 0;

      // animate visit
      setVisited((prev) => [...prev, node.val]);
      await sleep(speed);

      const left = Math.max(await dfs(node.left), 0);
      const right = Math.max(await dfs(node.right), 0);

      const localMax = node.val + left + right;
      if (localMax > maxSum) {
        maxSum = localMax;
        setCurrentMax(maxSum); // live update
      }

      return node.val + Math.max(left, right);
    }

    await dfs(root);
    return maxSum;
  }

  const handleRun = async () => {
    try {
      const arr = input
        .split(",")
        .map((x) => (x.trim() === "null" ? null : Number(x.trim())));
      const tree = buildTree(arr);
      if (!tree) throw new Error("Invalid tree");

      setVisited([]);
      setResult(null);
      setCurrentMax(null);
      setRunning(true);

      const start = performance.now();
      const sum = await runDFS(tree);
      const end = performance.now();
      const duration = ((end - start) / 1000).toFixed(3);

      setResult({ sum, time: duration });
      toast.success(`✅ Done in ${duration}s`);
    } catch (err) {
      toast.error("🚫 Invalid input");
      setResult(null);
      setCurrentMax(null);
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="p-6 space-y-4 flex flex-col gap-4 items-center">
      <Toaster />
      <pre className="w-[600px] p-6 border border-gray-200 bg-gray-50 rounded-sm">
        - 1,2,3 <br />- 10,2,10,20,1,-25,null,null,null,null,null,3,4
      </pre>
      <h1 className="text-xl font-bold">Binary Tree Max Path Sum Animation</h1>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="border p-2 rounded w-full"
        disabled={running}
      />
      <button
        onClick={handleRun}
        className={`px-4 py-2 text-white rounded ${
          running ? "bg-gray-400 cursor-not-allowed" : "bg-blue-500"
        }`}
        disabled={running}
      >
        {running ? "Running..." : "Run"}
      </button>

      {/* Speed slider */}
      <div className="space-y-1">
        <input
          type="range"
          min="10"
          max="500"
          step="10"
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          className="w-full"
          disabled={running}
        />
        <p className="text-sm text-gray-600">Speed: {speed}ms per node</p>
      </div>

      {/* Current live max path sum */}
      {running && currentMax !== null && (
        <div className="p-2 border rounded-lg bg-yellow-100 text-yellow-800">
          Current Max Path Sum: {currentMax}
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="p-4 border rounded-lg shadow bg-gray-50">
          <p className="text-lg font-semibold">
            Max Path Sum: <span className="text-green-600">{result.sum}</span>
          </p>
          <p className="text-sm text-gray-600">Time taken: {result.time}s</p>
        </div>
      )}

      {/* Animation */}
      <div className="flex flex-wrap gap-2">
        {visited.map((val, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0.8, opacity: 0.5 }}
            animate={{ scale: [1, 1.2, 1], opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="w-12 h-12 flex items-center justify-center border rounded shadow"
          >
            {val}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default BinaryTreeAnimation;
