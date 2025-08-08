import React from 'react';
import { ChevronRight, ChevronDown, Folder, File } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
  type?: 'file' | 'folder';
  icon?: React.ReactNode;
}

interface TreeViewProps {
  nodes: TreeNode[];
  className?: string;
  onNodeClick?: (node: TreeNode) => void;
  selectedNodeId?: string;
  expandable?: boolean;
}

interface TreeNodeProps {
  node: TreeNode;
  level?: number;
  onNodeClick?: (node: TreeNode) => void;
  selectedNodeId?: string;
  expandable?: boolean;
}

function TreeNodeComponent({ 
  node, 
  level = 0, 
  onNodeClick, 
  selectedNodeId,
  expandable = true 
}: TreeNodeProps) {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const hasChildren = node.children && node.children.length > 0;
  const isSelected = selectedNodeId === node.id;

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasChildren) {
      setIsExpanded(!isExpanded);
    }
  };

  const handleClick = () => {
    onNodeClick?.(node);
  };

  const getIcon = () => {
    if (node.icon) return node.icon;
    if (node.type === 'folder') return <Folder className="w-4 h-4" />;
    if (node.type === 'file') return <File className="w-4 h-4" />;
    return null;
  };

  return (
    <div>
      <div
        className={cn(
          'flex items-center py-1 px-2 rounded hover:bg-gray-100 cursor-pointer',
          isSelected && 'bg-blue-100 text-blue-900',
          `pl-${level * 4 + 2}`
        )}
        onClick={handleClick}
      >
        {hasChildren && expandable && (
          <button
            onClick={handleToggle}
            className="p-1 hover:bg-gray-200 rounded mr-1"
          >
            {isExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>
        )}
        
        {getIcon() && (
          <span className="mr-2 text-gray-500">
            {getIcon()}
          </span>
        )}
        
        <span className="text-sm">{node.label}</span>
      </div>
      
      {hasChildren && isExpanded && (
        <div>
          {node.children!.map((child) => (
            <TreeNodeComponent
              key={child.id}
              node={child}
              level={level + 1}
              onNodeClick={onNodeClick}
              selectedNodeId={selectedNodeId}
              expandable={expandable}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function TreeView({ 
  nodes, 
  className,
  onNodeClick,
  selectedNodeId,
  expandable = true 
}: TreeViewProps) {
  return (
    <div className={cn('space-y-1', className)}>
      {nodes.map((node) => (
        <TreeNodeComponent
          key={node.id}
          node={node}
          onNodeClick={onNodeClick}
          selectedNodeId={selectedNodeId}
          expandable={expandable}
        />
      ))}
    </div>
  );
} 