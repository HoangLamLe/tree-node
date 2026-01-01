import data from "./assets/data.json";
import "./App.css";

type TreeNode = {
  name: string;
  type: "folder" | "file";
  children?: TreeNode[];
};

type JsonValue = string | JsonObject;

interface JsonObject {
  [key: string]: JsonValue;
}

function jsonToTree(obj: JsonObject): TreeNode[] {
  return Object.entries(obj).map(([key, value]) => {
    if (key === "public") {
      return {
        name: key,
        type: "folder",
        children: typeof value === "object" ? jsonToTree(value) : [],
      };
    }

    if (typeof value === "object") {
      return {
        name: key,
        type: "folder",
        children: jsonToTree(value),
      };
    }

    return {
      name: key,
      type: "file",
    };
  });
}

const tree: TreeNode = {
  name: "root",
  type: "folder",
  children: jsonToTree(data),
};

function TreeNodeView({ node, level = 0 }: { node: TreeNode; level?: number }) {
  return (
    <div>
      <div className="tree-row" style={{ paddingLeft: level * 16 }}>
        <div className={node.type === "folder" ? "folder-box" : "file-box"} />
        <span>{node.name}</span>
      </div>

      {node.children?.map((child) => (
        <TreeNodeView key={child.name} node={child} level={level + 1} />
      ))}
    </div>
  );
}

export default function App() {
  return (
    <div className="folder-tree">
      {tree.children?.map((node) => (
        <TreeNodeView key={node.name} node={node} />
      ))}
    </div>
  );
}
