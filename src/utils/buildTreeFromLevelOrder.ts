import { TreeNode } from "../@types/shared.types";

export function buildTree(arr: (number | null)[]): TreeNode | null {
  if (!arr.length) return null;

  const root: TreeNode = { val: arr[0]!, left: null, right: null };
  const queue: (TreeNode | null)[] = [root];
  let i = 1;

  while (i < arr.length) {
    const node = queue.shift();
    if (node) {
      if (arr[i] != null) {
        node.left = { val: arr[i]!, left: null, right: null };
        queue.push(node.left);
      }
      i++;
      if (i < arr.length && arr[i] != null) {
        node.right = { val: arr[i]!, left: null, right: null };
        queue.push(node.right);
      }
      i++;
    }
  }
  return root;
}
