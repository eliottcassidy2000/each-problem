# GLn rank diffusion: simultaneous integer rounding and a twenty-fold energy constant

## Source pass and scope

Pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. This pass personally read to EOF:
- [FiniteFieldNets/Statements.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Preliminaries/Tensor/FiniteFieldNets/Statements.lean), definition RankBalancing.Bal.
- [FiniteFieldNets/Balancing.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Preliminaries/Tensor/FiniteFieldNets/Balancing.lean), lazy, diffuse, bal. The source moves only active tokens, uses rank modulo the generator count D, freezes ceiling(mean)+D tokens at each destination, and obtains geometric decay 9/16 of active squared mass. Its induction uses a 5/4 multiplier on the previous additive constant and ultimately permits 1000 in both bounds.
- Re-read [CloudRouting.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/CloudRouting.lean), [RelayCounting.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/CloudRouting/RelayCounting.lean), [Cells.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/CloudRouting/Cells.lean). The latter is a named unique-extension identity, and the walk uses the actual generator label at each step; combined endpoint relay assignment is a distinct problem.

The following gives a direct stronger mathematical construction for the exact finite-type diffusion interface, conditional only on its displayed spectral input. It has not been replayed in Lean. It is not a proof of the global abc or Langlands statements.

## 1. Rounding both sides of one move

Let H be a finite abelian group, h=|H|, and let g_1,...,g_D be a nonempty list (repetitions allowed). Write

    (P gamma)(v)=D^{-1} sum_j gamma(v-g_j).

Assume the source's inequality ||P f - mean(f)||_2^2 <= (9/16)||f||_2^2 for all real f. For any nonnegative integral active-token vector gamma, there exist integers x_{u,j} with

    floor(gamma(u)/D) <= x_{u,j} <= ceil(gamma(u)/D),
    sum_j x_{u,j}=gamma(u),
    floor((P gamma)(v)) <= y(v)=sum_j x_{v-g_j,j} <= ceil((P gamma)(v)).

Proof: use a two-shore flow network with source-to-u capacity exactly gamma(u), one named edge u->u+g_j with the given floor and ceiling as lower and upper bounds, v-to-sink capacity interval [floor(Pgamma(v)),ceil(Pgamma(v))], and a return edge sink-to-source of capacity exactly sum gamma. The fractional assignment gamma(u)/D is feasible. Integer lower/upper bounds and the integral circulation theorem give the displayed integers. Parallel generator labels are kept as distinct edges. Assign actual active tokens at u to these slots in any fixed order; no token is duplicated or identified.

In particular, compared with the source's one-shore rank assignment, destination rounding slack falls from D to 1 (strictly less than 1 in absolute value). For the per-step scaled load,

    D sum_{u,j} x_{u,j}^2
      = ||gamma||_2^2 + sum_u r_u(D-r_u)
      <= ||gamma||_2^2 + hD^2/4,

where r_u=gamma(u) mod D. This is exact: in row u exactly r_u slots have the ceiling, the others the floor.

## 2. Freeze at ceiling(mean)+1 and stop the active tail

Let gamma_0 count all original tokens. At each step i move only active tokens according to the preceding rounding, and freeze up to ceil(mu_i)+1 at each destination, where mu_i=mean(gamma_i). Previously frozen tokens stay fixed forever. The new active count is

    gamma_{i+1}(v)=(y_i(v)-ceil(mu_i)-1)_+.

Since y_i(v)<=ceil(Pgamma_i(v)) <= Pgamma_i(v)+1 and ceil(mu_i)>=mu_i,

    gamma_{i+1}(v) <= (Pgamma_i(v)-mu_i)_+.

Writing Q_i=||gamma_i||_2^2 and rho=3/4, the exact input contraction yields Q_{i+1}<=rho^2 Q_i and Q_i<=rho^(2i)Q_0. The source's stopped-token semantics are unchanged. All tokens not selected to move have mv=none, including any originally inactive marked subset. At every finite m the active vector and frozen mass are integral and sum to the original selected mass.

## 3. Sum the actual loads, not a recursive Young loss

Let L_{u,j}=sum_{i<m} x_{i,u,j}. In the Euclidean space indexed by the named directed generator slots, Minkowski's inequality and the exact step energy give

    sqrt(D sum L^2)
      <= sum_{i<m} sqrt(Q_i+hD^2/4)
      <= 4(1-rho^m)sqrt(Q_0) + (mD sqrt(h))/2.

At any final site v, all selected tokens there are either frozen in an earlier step or active at step m. Thus, using Cauchy--Schwarz for each mean,

    sqrt(h) N_m(v)
      <= sqrt(h) sum_{i<m}(ceil(mu_i)+1) + sqrt(h) gamma_m(v)
      <= [4(1-rho^m)+sqrt(h)rho^m]sqrt(Q_0) + 2m sqrt(h).

These inequalities hold for every m>=0. The original diffuse lemma permits arbitrary marked active subsets; the same inequalities apply to their counts, since inactive tokens do not move and are not counted in N_m. The source's actual walk identity then remains available with exactly the new L_{u,j}.

Choose the least nonnegative m satisfying 16h(9/16)^m<=1. It depends only on h, not on token count or placement. The terminal square-root coefficient is <=17/4. Applying (a+b)^2 <= (1+eta)a^2+(1+1/eta)b^2 with eta=1/4 to the load and eta=1/10 to the terminal expression gives

    D sum L^2 <= 20 Q_0 + (5/4)m^2 D^2 h,
    h N_m(v)^2 <= (3179/160) Q_0 + 44m^2 h
              <= 20 Q_0 + 44m^2 h.

Here 3179/160=1.1*(17/4)^2. Hence one integral common additive budget C=(2 D^2+44)m^2 h suffices. This is polynomial in h,D,m, without the (5/4)^m additive inflation of the original induction. Taking longer m and a suitable Young parameter yields leading coefficient 16+epsilon for any epsilon>0 with an explicit finite common budget (not a claim of sharpness). For the literal RankBalancing.Bal input, D=2*4^a, h=2^k and the first bound uses D/2 instead of D. Thus the source's 1000 can be replaced by 20 in both clauses, using its own lazy spectral inequality and the same generator list; with D/2 the first actually has leading coefficient 10. The source's subsequent CloudRouting constants could be recalculated using the smaller numbers, not asserted to be kernel-verified here.

## 4. Exact finite replay

A lower-bound integral circulation solver (augmenting paths after subtracting lower capacities) independently tested 2,582 initial banks and 12,935 steps, with 1,704,924 row/column/slot/cap checks. Cases: h=1,2,4,8,16, 250 seeded random vectors each with entries 0..200, generators all h group elements plus h zero labels plus h seeded labels, and m=1..9; all vectors with entries 0..5 for h=2,4, generators full group plus equally many zero labels, m=5. Groups are the XOR groups, seed 5631 using uint32 recurrence 1664525*s+1013904223. For each step tested the exact row and column bounds, the pointwise positive-part comparison multiplied by Dh, 16Q_next<=9Q, and 4D sum x^2<=4Q+hD^2. Also compared cumulative and terminal square-root bounds numerically. These examples have a stronger spectral contraction than 9/16, so the tests do not establish worst-case sharpness. The inequalities above are the all-order proof.

## 5. Connections and next test

- [Uniform signed rounding gap and four-step contraction](https://github.com/eliottcassidy2000/math/commit/d04be74f7ff9e1354696563bb4a302b9b916a29d): here the rounding is coordinated at BOTH ends before applying a contraction.
- [Terminal-gap freezing under growing ternary pins](https://github.com/eliottcassidy2000/math/commit/0a1fb575821a2262f9f6d59b1f82746ec745ff88): freeze only the marked bounded part and propagate an honest remaining state.
- [Exact flow-defect observation and adaptive component quotient](https://github.com/eliottcassidy2000/math/commit/8769031019ccec253f1f16032340e0059ba3c4e0): the integral flow constraint is the missing joint register, not a separately averaged count.
- In the preceding [two-relay exact parity-energy theorem](https://github.com/eliottcassidy2000/each-problem/commit/da3b2e14959999cafbcb7c0a0abc09e3ea939901), and [Shannon's linear padding](https://github.com/eliottcassidy2000/each-problem/commit/5765330ce200da069839136cba2eef86b72467d4), endpoint balancing occurs after diffusion. This construction instead coordinates source and target counts DURING every walk step. Both can be used in sequence; neither replaces the named router identity.

Next: can the exact support of the active positive part improve the common coefficient below 16, or construct a near-saturating bank? A fixed geometric tail bound alone cannot decide its attained constant. A particular finite graph flow remains a deterministic finite construction (no global Collatz convergence follows).
