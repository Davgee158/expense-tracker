import { useState } from "react";
import { BudgetHeader } from "../components/BudgetComponents/BudgetHeader";
import { BudgetCard } from "../components/BudgetComponents/BudgetCard";
import { AddPotModal } from "../components/PotsComponents/AddPotModal";
import { EditPotModal } from "../components/PotsComponents/EditPotModal";
import { DeletePotDialog } from "../components/PotsComponents/DeletePotDialog";
import { AddMoneyModal } from "../components/PotsComponents/AddMoneyModal";
import { WithdrawMoneyModal } from "../components/PotsComponents/WithdrawMoneyModal";
import { usePots } from "../context/usePots";
import type { Pot } from "../context/PotsContext";
import BottomNav from "../components/HomepageComponents/BottomNav";
import SideBar from "../components/HomepageComponents/SideBar";

function PotsPage() {
  const {
    pots: contextPots,
    addPot,
    updatePot,
    deletePot,
    addMoneyToPot,
    withdrawMoneyFromPot,
  } = usePots();

  // Local state for modals
  const [editingPot, setEditingPot] = useState<Pot | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [deletingPot, setDeletingPot] = useState<Pot | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addMoneyPot, setAddMoneyPot] = useState<Pot | null>(null);
  const [isAddMoneyOpen, setIsAddMoneyOpen] = useState(false);
  const [withdrawMoneyPot, setWithdrawMoneyPot] = useState<Pot | null>(null);
  const [isWithdrawMoneyOpen, setIsWithdrawMoneyOpen] = useState(false);
  const [hoveringButton, setHoveringButton] = useState<string | null>(null);

  // Calculate totals
  const totalSaved = contextPots.reduce((sum, p) => sum + p.total, 0);
  const totalTarget = contextPots.reduce((sum, p) => sum + p.target, 0);

  // Transform pots to match BudgetCard format
  const displayPots = contextPots.map((pot) => ({
    name: pot.name,
    amount: pot.target,
    spent: pot.total,
    color: pot.theme,
  }));

  // Handlers for Edit
  const handleEditClick = (pot: Pot) => {
    setEditingPot(pot);
    setIsEditModalOpen(true);
  };

  const handleEditSave = (updatedPot: Pot) => {
    if (editingPot) {
      updatePot(editingPot.name, updatedPot);
    }
    setIsEditModalOpen(false);
    setEditingPot(null);
  };

  // Handlers for Delete
  const handleDeleteClick = (pot: Pot) => {
    setDeletingPot(pot);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (deletingPot) {
      deletePot(deletingPot.name);
      setIsDeleteDialogOpen(false);
      setDeletingPot(null);
    }
  };

  // Handlers for Add
  const handleAddPotSave = (newPot: Pot) => {
    addPot(newPot);
    setIsAddModalOpen(false);
  };

  // Handlers for Add Money
  const handleAddMoneyClick = (pot: Pot) => {
    setAddMoneyPot(pot);
    setIsAddMoneyOpen(true);
  };

  const handleAddMoneySave = (amount: number) => {
    if (addMoneyPot) {
      addMoneyToPot(addMoneyPot.name, amount);
      setIsAddMoneyOpen(false);
      setAddMoneyPot(null);
    }
  };

  // Handlers for Withdraw Money
  const handleWithdrawMoneyClick = (pot: Pot) => {
    setWithdrawMoneyPot(pot);
    setIsWithdrawMoneyOpen(true);
  };

  const handleWithdrawMoneySave = (amount: number) => {
    if (withdrawMoneyPot) {
      withdrawMoneyFromPot(withdrawMoneyPot.name, amount);
      setIsWithdrawMoneyOpen(false);
      setWithdrawMoneyPot(null);
    }
  };

  return (
    <div className="lg:flex">
      <SideBar />
      <div
        className="p-4 min-h-screen md:p-8 lg:w-full"
        style={{ backgroundColor: "#F8F4F0" }}
      >
        {/* Header */}
        <BudgetHeader title="Pot" onAddClick={() => setIsAddModalOpen(true)} />

        {/* Pots List */}
        <div className="lg:grid lg:grid-cols-2 lg:gap-6">
          {displayPots.map((pot, index) => {
          const contextPot = contextPots.find((p) => p.name === pot.name);
          const isLastPot = index === displayPots.length - 1;
          return (
            <div key={pot.name} className={isLastPot ? "mb-14 lg:mb-0" : ""}>
              <BudgetCard
                budget={pot}
                contextBudget={contextPot as any}
                onEdit={() => contextPot && handleEditClick(contextPot)}
                onDelete={() => contextPot && handleDeleteClick(contextPot)}
                onPotsPage={true}
                progressBarHeight="h-2"
                progressBarPadding="p-0"
                showPercentage={true}
                leftLabel="Saved"
                rightLabel="Target"
                rightValue={contextPot?.target}
                children={
                  contextPot && (
                    <div className="flex gap-3 mb-2">
                      <button
                        onClick={() => handleAddMoneyClick(contextPot)}
                        className="flex-1 p-4 text-black rounded-lg cursor-pointer text-sm font-semibold "
                        style={{ backgroundColor: "#F8F4F0" }}
                      >
                        + Add Money
                      </button>
                      <button
                        onClick={() => handleWithdrawMoneyClick(contextPot)}
                        className="flex-1 p-4 text-black rounded-lg cursor-pointer text-sm font-semibold"
                        style={{ backgroundColor: "#F8F4F0" }}
                      >
                        Withdraw
                      </button>
                    </div>
                  )
                }
              />
            </div>
          );
        })}
        </div>
        

        {/* Empty State */}
        {contextPots.length === 0 && (
          <div className="bg-white rounded-xl p-12 text-center">
            <p className="text-gray-500 mb-4">No pots yet</p>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-6 py-2 bg-black text-white rounded-lg cursor-pointer text-sm font-semibold transition-all hover:bg-gray-800"
            >
              Create Your First Pot
            </button>
          </div>
        )}

        {/* Add Pot Modal */}
        <AddPotModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onSave={handleAddPotSave}
        />

        {/* Edit Pot Modal */}
        {editingPot && (
          <EditPotModal
            pot={editingPot}
            isOpen={isEditModalOpen}
            onClose={() => {
              setIsEditModalOpen(false);
              setEditingPot(null);
            }}
            onSave={handleEditSave}
          />
        )}

        {/* Delete Pot Dialog */}
        <DeletePotDialog
          pot={deletingPot}
          isOpen={isDeleteDialogOpen}
          onConfirm={handleDeleteConfirm}
          onCancel={() => {
            setIsDeleteDialogOpen(false);
            setDeletingPot(null);
          }}
        />

        {/* Add Money Modal */}
        {addMoneyPot && (
          <AddMoneyModal
            potName={addMoneyPot.name}
            isOpen={isAddMoneyOpen}
            onClose={() => {
              setIsAddMoneyOpen(false);
              setAddMoneyPot(null);
            }}
            onSave={handleAddMoneySave}
          />
        )}

        {/* Withdraw Money Modal */}
        {withdrawMoneyPot && (
          <WithdrawMoneyModal
            potName={withdrawMoneyPot.name}
            potTotal={withdrawMoneyPot.total}
            isOpen={isWithdrawMoneyOpen}
            onClose={() => {
              setIsWithdrawMoneyOpen(false);
              setWithdrawMoneyPot(null);
            }}
            onSave={handleWithdrawMoneySave}
          />
        )}
      </div>
      <BottomNav />
    </div>
  );
}

export default PotsPage;
