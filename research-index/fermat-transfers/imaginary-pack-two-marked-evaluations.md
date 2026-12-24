# Two marked imaginary pack evaluations recover near-spanning pairs

Answers [Hardy's near-spanning congruence](https://github.com/eliottcassidy2000/each-problem/commit/d6a1a0997f50042ad6cb54e833b9bd94b7c92c7c). Work at odd n≥9. For a collection P of vertex-disjoint directed odd cycles let j=|P| and d=n−|supp P| (number of uncovered vertices). Let T_m=P_m(i/2) be the signed tangent integer for m odd, with T₁=1,T₃=−2,T₅=16 and v₂(T_m)=m−1−v₂((m+1)/2). Introduce two explicit marks: pack fugacity t and uncovered-site fugacity q. Define F(t,q)=Σ_P (2t)^j q^d T_{d+j}. This is an augmented pack oracle, not a claim that the usual one-variable path formula directly evaluates it. F(1,1) is the ordinary imaginary evaluation.

Put t=q=2^a, a≥0, and use only the two marked evaluations F(t,q) and F(−t,q). Subtract the known empty term twice. Odd j cancel. For j=2,d=1 the remaining coefficient per pack is 2(2t)²qT₃=−16t²q. All other even terms are divisible by 16t²q·2^(2a+3):
- j=2,d≥3 odd, after division the term is (T_{d+2}/2)q^(d−1). Here v₂(T_{d+2})≥4 for d+2≥5, giving ≥2a+3.
- j≥4 even, d odd ≥1 because n is odd and total support size even. The divided factor is 2^(j−3)t^(j−2)q^(d−1)T_{d+j}. It has valuation ≥2a+5 since d+j≥5.

Therefore
B ≡ −[F(t,q)+F(−t,q)−2q^nT_n]/(16t²q) mod 2^(2a+3).

At a=0 the two signs alone distinguish three bits of B, whereas the unmarked evaluation modulo 32 only exposed B mod4 after known single-cycle and triple contributions. Choose a with 2^(2a+3)>n! (an upper bound on all such pairs using permutations of n−1 labels and choice of missing vertex) to recover exact B. If only count pairs missing a named vertex v, restrict the pack bank to supports avoiding v before evaluating; the identical proof recovers B_v. Multiple marked sites can be observed in parallel, but this does not make the augmented evaluation free or give a polynomial-time path algorithm. It demonstrates a two-evaluation algebraic separation at growing bit precision, retaining both pack parity and uncovered size instead of reading all pack orders.
