import { useState } from "react";
import { useNavigate } from "react-router";
import MultiDonut from "../components/HomepageComponents/MultiDonut";
import BottomNav from "../components/HomepageComponents/BottomNav";
import { BudgetCard } from "../components/BudgetComponents/BudgetCard";
import { BudgetHeader } from "../components/BudgetComponents/BudgetHeader";
import { EditBudgetModal } from "../components/BudgetComponents/EditBudgetModal";
import { DeleteBudgetDialog } from "../components/BudgetComponents/DeleteBudgetDialog";
import { AddBudgetModal } from "../components/BudgetComponents/AddBudgetModal";
import { useBudgets } from "../context/useBudgets";
import data from "../data/data.json";
import SideBar from "../components/HomepageComponents/SideBar";

function BudgetPage() {
  const navigate = useNavigate();
  // Get budgets from Context
  const {
    budgets: contextBudgets,
    deleteBudget,
    updateBudget,
    addBudget,
  } = useBudgets();

  // Local state for modals/dialogs
  const [editingBudget, setEditingBudget] = useState<
    (typeof contextBudgets)[0] | null
  >(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [deletingBudget, setDeletingBudget] = useState<
    (typeof contextBudgets)[0] | null
  >(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Transform budgets to include spending data
  const budgets = contextBudgets.map((budget) => {
    // Calculate spent for this specific category in August only
    const categorySpent = Math.abs(
      data.transactions
        .filter((t) => {
          const date = new Date(t.date);
          return (
            t.category === budget.category &&
            date.getMonth() === 7 && // August is month 7 (0-indexed)
            date.getFullYear() === 2024
          );
        })
        .reduce((sum, t) => sum + t.amount, 0),
    );

    return {
      name: budget.category,
      amount: budget.maximum,
      spent: categorySpent,
      color: budget.theme,
    };
  });

  const spent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const limit = budgets.reduce((sum, b) => sum + b.amount, 0);

  // Get last 3 transactions for each category
  const getCategoryTransactions = (categoryName: string) => {
    return data.transactions
      .filter((t) => t.category === categoryName)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 3);
  };

  // Handlers for Edit
  const handleEditClick = (budget: (typeof contextBudgets)[0]) => {
    setEditingBudget(budget);
    setIsEditModalOpen(true);
  };

  const handleEditSave = (updatedBudget: (typeof contextBudgets)[0]) => {
    // Pass the OLD category name so updateBudget can find it
    if (editingBudget) {
      updateBudget(editingBudget.category, updatedBudget);
    }
    setIsEditModalOpen(false);
    setEditingBudget(null);
  };

  // Handlers for Delete
  const handleDeleteClick = (budget: (typeof contextBudgets)[0]) => {
    setDeletingBudget(budget);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (deletingBudget) {
      deleteBudget(deletingBudget.category);
      setIsDeleteDialogOpen(false);
      setDeletingBudget(null);
    }
  };

  // Handlers for Add
  const handleAddBudgetSave = (newBudget: (typeof contextBudgets)[0]) => {
    addBudget(newBudget);
    setIsAddModalOpen(false);
  };

  return (
    <div className="lg:flex">
      <SideBar />
      <div
        className="p-4 md:p-8 min-h-screen lg:w-full"
        style={{ backgroundColor: "#F8F4F0" }}
      >
        {/* Budget Header */}
        <BudgetHeader
          title="Budgets"
          onAddClick={() => setIsAddModalOpen(true)}
        />

        <div className="lg:flex lg:gap-6">
          <div className="bg-white rounded-xl p-6 mb-4 lg:mb-0 lg:w-[40%] lg:h-fit">
            <MultiDonut
              budgets={budgets}
              spent={spent}
              limit={limit}
              showHeader={true}
              isDetailPage={true}
              showSpentInLegend={true}
            />
          </div>

          <div className="w-full">
            {budgets.map((budget) => {
              const categoryTransactions = getCategoryTransactions(budget.name);
              const contextBudget = contextBudgets.find(
                (b) => b.category === budget.name,
              );
              return (
                <div key={budget.name} className="mb-4 last:mb-16">
                  <BudgetCard
                    budget={budget}
                    contextBudget={contextBudget}
                    onEdit={() => handleEditClick(contextBudget!)}
                    onDelete={() => handleDeleteClick(contextBudget!)}
                    latestTransactions={categoryTransactions}
                    showLatestSpending={true}
                    onSeeAllClick={() =>
                      navigate(`/transactions?category=${budget.name}`)
                    }
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Edit Modal */}
        {editingBudget && (
          <EditBudgetModal
            budget={editingBudget}
            isOpen={isEditModalOpen}
            onClose={() => {
              setIsEditModalOpen(false);
              setEditingBudget(null);
            }}
            onSave={handleEditSave}
          />
        )}

        {/* Delete Dialog */}
        <DeleteBudgetDialog
          budget={deletingBudget}
          isOpen={isDeleteDialogOpen}
          onConfirm={handleDeleteConfirm}
          onCancel={() => {
            setIsDeleteDialogOpen(false);
            setDeletingBudget(null);
          }}
        />

        {/* Add Budget Modal */}
        <AddBudgetModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onSave={handleAddBudgetSave}
        />
      </div>
      <BottomNav />
    </div>
  );
}

export default BudgetPage;
