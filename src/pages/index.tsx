import React, { useEffect, useState } from "react";
import Table from "@/components/ui/table";
import Input from "@/components/ui/input";
import Button from "@/components/ui/button";
import { Item } from "@/types/pages/index";

export default function ItemsPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [newItem, setNewItem] = useState({ title: "", subtitle: "" });
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Load saved data
  useEffect(() => {
    const saved = localStorage.getItem("items");
    if (saved) setItems(JSON.parse(saved));
  }, []);

  // Save data on change
  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);

  // Add new item
  const handleAdd = () => {
    if (!newItem.title.trim() || !newItem.subtitle.trim()) return;
    const newData: Item = {
      id: Date.now(),
      title: newItem.title.trim(),
      subtitle: newItem.subtitle.trim(),
      createdAt: new Date().toLocaleString(),
    };
    setItems((prev) => [...prev, newData]);
    setNewItem({ title: "", subtitle: "" });
    setIsCreateModalOpen(false);
  };

  // Save edit
  const handleSaveEdit = () => {
    if (!editingItem) return;
    setItems((prev) =>
      prev.map((item) => (item.id === editingItem.id ? editingItem : item))
    );
    setEditingItem(null);
  };

  // Delete item
  const handleDelete = (id: number) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <div className="p-8 max-w-3xl mx-auto font-vazir">
      <h1 className="text-2xl font-bold mb-6 text-center text-primary-700">
        List Management
      </h1>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-20">
          <p className="text-dominant-500 mb-4">No items yet.</p>
          <Button
            className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-2 rounded-lg transition"
            onClick={() => setIsCreateModalOpen(true)}
          >
            Create First Item
          </Button>
        </div>
      ) : (
        <>
          <div className="flex justify-end mb-4">
            <Button
              className="bg-primary-600 hover:bg-primary-500 text-white px-5 py-2 rounded-lg transition"
              onClick={() => setIsCreateModalOpen(true)}
            >
              Create
            </Button>
          </div>

          <div className="bg-primary  rounded-xl shadow-md p-4 border border-dominant-200">
            <Table<Item>
              data={items}
              columns={[
                { key: "createdAt", header: "Date Created", sortable: true },
                { key: "title", header: "Title", sortable: true },
                { key: "subtitle", header: "Subtitle", sortable: true },
                {
                  key: "actions" as keyof Item,
                  header: "Actions",
                  render: (_, row) => (
                    <div className="flex justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="bg-accent-600  text-white hover:bg-accent-500  "
                        onClick={() => setEditingItem(row)}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="bg-accent-600 hover:bg-accent-500 text-white"
                        onClick={() => handleDelete(row.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  ),
                },
              ]}
            />
          </div>
        </>
      )}

      {/* Create Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-dominant-800/40 backdrop-blur-sm">
          <div className="bg-primary rounded-2xl p-6 shadow-2xl w-[90%] max-w-md border border-accent">
            <h2 className="text-lg font-semibold mb-4 text-white">
              Create New Item
            </h2>

            <div className="flex flex-col gap-3">
              <Input
                label="Title"
                value={newItem.title}
                onChange={(e) =>
                  setNewItem({ ...newItem, title: e.target.value })
                }
              />
              <Input
                label="Subtitle"
                value={newItem.subtitle}
                onChange={(e) =>
                  setNewItem({ ...newItem, subtitle: e.target.value })
                }
              />

              <div className="flex justify-end gap-2 mt-4">
                <Button
                  className="bg-accent-500 hover:bg-accent-400 text-white"
                  onClick={() => setIsCreateModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="bg-primary-500 hover:bg-primary-400 text-white"
                  onClick={handleAdd}
                >
                  Create
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editingItem && (
        <div className="fixed inset-0 flex items-center justify-center bg-dominant-800/40 backdrop-blur-sm">
          <div className="bg-primary rounded-2xl p-6 shadow-2xl w-[90%] max-w-md border border-dominant-300">
            <h2 className="text-lg font-semibold mb-4 text-white">
              Edit Item
            </h2>

            <div className="flex flex-col gap-3">
              <Input
                label="Title"
                value={editingItem.title}
                onChange={(e) =>
                  setEditingItem({ ...editingItem, title: e.target.value })
                }
              />
              <Input
                label="Subtitle"
                value={editingItem.subtitle}
                onChange={(e) =>
                  setEditingItem({ ...editingItem, subtitle: e.target.value })
                }
              />
              <p className="text-sm text-white">
                Created: {editingItem.createdAt}
              </p>

              <div className="flex justify-end gap-2 mt-4">
                <Button
                  className="bg-accent-500 hover:bg-accent-400 text-white"
                  onClick={() => setEditingItem(null)}
                >
                  Cancel
                </Button>
                <Button
                  className="bg-primary-600 hover:bg-primary-500 text-white"
                  onClick={handleSaveEdit}
                >
                  Save
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
