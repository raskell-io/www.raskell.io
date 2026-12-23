-- Splitting a bill, from https://raskell.io/articles/haskell-lean-and-the-missing-rappen/
-- Checked with Lean 4.38.0-rc2. The proofs were written by Claude. MIT licence.

def split (total n : Nat) : List Nat :=
  (List.range n).map fun i => total / n + if i < total % n then 1 else 0

theorem sum_aux (q r n : Nat) :
    ((List.range n).map fun i => q + if i < r then 1 else 0).sum = n * q + min r n := by
  induction n with
  | zero => simp
  | succ n ih =>
    rw [List.range_succ, List.map_append, List.sum_append, ih, Nat.succ_mul]
    simp
    split <;> omega

theorem split_sum (total n : Nat) (h : 0 < n) : (split total n).sum = total := by
  unfold split
  rw [sum_aux, Nat.min_eq_left (Nat.le_of_lt (Nat.mod_lt _ h))]
  exact Nat.div_add_mod total n

theorem split_fair (total n : Nat) : ∀ a ∈ split total n, ∀ b ∈ split total n, a ≤ b + 1 := by
  intro a ha b hb
  simp only [split, List.mem_map] at ha hb
  obtain ⟨i, _, rfl⟩ := ha
  obtain ⟨j, _, rfl⟩ := hb
  split <;> split <;> omega

theorem split_length (total n : Nat) : (split total n).length = n := by
  simp [split]

-- One guest pays for everyone, and the shares still add up.
def generous (total n : Nat) : List Nat :=
  total :: List.replicate (n - 1) 0

theorem generous_sum (total n : Nat) : (generous total n).sum = total := by
  simp [generous]

#eval split 10000 3      -- [3334, 3333, 3333]
#eval generous 10000 3   -- [10000, 0, 0]
#print axioms split_sum
