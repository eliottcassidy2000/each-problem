# When a modular path-rank computation certifies characteristic zero

The [March 10 S53 engineering synthesis](https://github.com/eliottcassidy2000/math/blob/3bbf7192d577584fd881d032b546b7b609ae5392/03-artifacts/drafts/engineering-synthesis-2026-03-10-S53.md) proposes checking ranks at several small primes. This is useful, but for regular path homology a drop in the forbidden block has the opposite sign from a drop in a full boundary. Here is the exact transfer identity and a deterministic certificate, restricted to the standalone graph-homology application.

In degree d write A_d for the number of allowed regular input words; D_d is the full boundary on that input module, and J_d is the forbidden-row projection. Let δ_p(M)=rank_Q(M)−rank_Fp(M). For any finite digraph,

    β_d(F_p) − β_d(Q)
      = δ_p(D_d) + δ_p(D_(d+1)) − δ_p(J_(d+1)).

The field-level formula β_d=A_d−rank D_d−rank D_(d+1)+rank J_(d+1) follows by taking kernels on the allowed inputs and using rank-nullity on the forbidden projection of im D_(d+1). Subtraction proves the identity. Each δ counts positive Smith factors divisible by p. In particular, if J_(d+1) has no p-primary defect, modular vanishing forces rational vanishing; the two full boundary ranks need not be separately certified in advance. If the modular Betti number is nonzero, it is an upper bound under that same hypothesis.

## Transfer that is already unconditional

For a tournament J_1 and J_2 have full primitive rank: J_1 is zero; J_2 has disjoint row supports, because deleting the middle yields just one possible forbidden face per path. Each nonzero row has entries ±1. J_3 is an incidence matrix with a ground row omitted: the two internal deletions have opposite signs and each is either forbidden or not. In a tournament neither internal deletion can create a consecutive repeat, since that would require a directed two-cycle. Incidence pivoting along a spanning forest gives every nonzero Smith factor 1. Thus degrees 1 and 2 satisfy the modular upper bound at *every* prime. In particular the archived S50/S51 finite-field Paley(11) and Paley(19) regular replays also prove rational vanishing in degrees 1–2, using no rational run. For degree 3 the required forbidden block is J_4, not J_3; this short transfer alone does not certify it.

## Exact portable upper-rank receipt

For M an integer constraint block and r its modular rank, choose rows I and columns B of a nonsingular r×r pivot minor P modulo p. Put Q=M[I,B^c], R=M[I^c,B], S=M[I^c,B^c]. The modular lower bound r certifies rational rank exactly iff

    det(P) S = R adj(P) Q

over the integers. Equivalently solve P X=Q exactly and check R X=S. This follows by block elimination over Q and checks only the Schur-complement block. A more economical proof receipt may instead give enough independent *integer* column relations to cover all nonpivot columns. Check that their matrix on those columns has full rational rank (one modular minor suffices), and directly multiply M times the relations. Repeated equal modular ranks cannot replace this structural or exact upper bound.

S44's grounded incidence, S52's stacked ranks, and S51's equal-start Cayley chart serve different roles: the forest supplies an all-prime upper-rank receipt, stacking gives the signed error accounting, and translation reduces the dimensions of the matrices that need receipts. For a splitting prime with equality of the forbidden rank checked in a single Cayley start chart, the receipt certifies the full forbidden block without checking character-by-character ranks.