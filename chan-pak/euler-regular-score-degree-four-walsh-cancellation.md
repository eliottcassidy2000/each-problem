# Degree four is constant, not fluctuating, on the regular score class

Follow-up to the [even-block Hamilton–Walsh expansion](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). Let S be signed skew adjacency, with S1=0, and normalize the Hamilton count by n!/2^(n−1). Its degree-four slice has the same value at **every regular tournament** of odd order n≥5: `(n−5)/(2(n−2))`.
Thus there is no nondegenerate degree-four fluctuation in this fixed class at any scaling. This does not claim a conditional limit for the remainder or for other score sequences.

All sums below run over distinct displayed letters. Let W=Σ S_ab S_bc=n(n−1), by summing at the middle vertex and using row sum zero. Put C=Σ S_ab S_bc S_cd S_da, P=Σ S_ab S_bc S_cd S_de, Q=Σ S_ab S_bc S_de S_ef. The two even-block patterns of length four contribute respectively P/(n)_4 and Q/[2(n)_4], from n−4 choices of a four-edge block and binom(n−4,2) choices of two vertex-disjoint two-edge blocks in a permutation, with denominators (n)_5 and (n)_6, respectively. At n=5 the second pattern is empty and Q=0.

**One block.** Use Σ_e S_de=0 to add back the repeat cases e=a,b,c into P with reversed sign. The first is C; the last is −(n−3)W. The middle case sums to zero: after summing S_ab over a outside b,c,d one gets S_bc+S_bd, and the remaining factors give S_cd S_db−S_bc S_cd, whose two full sums tie by relabeling. Hence P=(n−3)W−C.

**Two blocks.** For fixed a,b,c the interior sum over d,e,f in their complement B is |B|(|B|−1)−Σ_(v∈B)(S_va+S_vb+S_vc)², by the same wedge formula for the induced tournament. The diagonal terms give (n−3)(n−7)W. Of the cross terms, the pair a,c is −C by skew symmetry. The pair a,b sums to zero: sum S_bc over c outside a,b,v to get S_ab−S_bv; the residual is S_va S_vb+S_ab S_va, and its sums are −W and W. The pair b,c is the same by reversal. Thus Q=(n−3)(n−7)W+2C.


Therefore P+Q/2=(n−3)(n−5)W/2. In particular the potentially varying named four-cycle term cancels. This identity separates the full degree-four contribution from its individual path-block types.

As controls, on seven sites the interval steps {1,2,3} give (P,Q)=(-112,560), and the Paley steps {1,2,4} give (336,-336). Both totals P+Q/2 are 168, despite the opposite ordering of the two blocks. The original unconditioned tail bound does not automatically survive conditioning on exact regularity; a conditional limit for H needs additional control.