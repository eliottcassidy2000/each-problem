# Nine-clock boundary jets: the missing modular transport

Transfer 370, [KPS S52](https://github.com/eliottcassidy2000/math/commit/0b075953d7ac3ad71e5782c0891de7294caa66b9). A constant forbidden symbol does not make the actual boundary symbol constant, especially in characteristic dividing the cyclic order. Here is an exact modular computation including repeated-root information.

Use C on Z/9 with steps {1,5,6,7}, distinct paths. Work over R=F3[t]/(t^9−1)=F3[ε]/ε^9, ε=t−1. Root-normalized chains give free R-modules because forbidden rows retain the root. For each boundary d_k, reduce its module matrix modulo ε^j for j=1..9. A Smith elementary divisor ε^e contributes max(0,j−e) to the F3 rank. The differences of consecutive jet ranks count the number of exponents <j. This works even though there is just one eigenvalue, not nine independent Fourier lines.

Compute raw normalized face matrices with the first-face coefficient t^(new root); in truncated jets replace t^s by (1+ε)^s. Because the forbidden block is constant F, rank of the restriction to its kernel is raw rank minus j·rank(F). Exact rank table (columns j=1..9):

 d1: 0,1,2,3,4,5,6,7,8
 d2: 3,6,9,12,15,18,21,24,28
 d3: 8,17,26,35,44,53,62,71,80
 d4: 21,42,63,84,105,126,147,168,190
 d5: 35,71,107,143,179,215,251,287,323
 d6: 37,74,111,148,185,222,259,296,333
 d7: 26,52,78,104,130,156,182,208,234
 d8: 7,14,21,28,35,42,49,56,63.

Thus besides unit factors (counts respectively 0,3,8,21,35,37,26,7), the five nonunit nonzero factors are ε,ε^8,ε,ε^8,ε in degrees1..5. All remaining elementary divisors are zero in R. The rank table proves this by first differences; no numerical eigenvalue calculation. Top-degree and all forty-five initial jet rows can be recovered by literal signed face deletion, polynomial expansion using binomial coefficients, and sparse finite-field pivot elimination, with row index = normalized face index · j + jet degree. When multiple deletions normalize to the same row, add coefficients modulo3 before reducing.

**Module calculation.** Cancel each unit entry as a contractible direct summand of the free complex (row and column operations make it an identity block; d²=0 then separates the adjacent maps). The remaining ranks in degrees 0..8 are (1,1,1,1,1,2,0,0,0), obtained from a_k−u_k−u_(k+1), with a=(1,4,12,30,57,74,63,33,7). Cancellation does not change nonunit elementary divisors, because it removes only zero directions from the neighboring maps. Normalize the residual consecutive scalar maps to ε and ε^8 alternately. The last row (ε times a unimodular row) can be changed to [ε,0]. Hence the minimal complex is

    R² --[ε,0]--> R --ε^8--> R --ε--> R --ε^8--> R --ε--> R
    degree 5       4           3        2           1        0

and the only homology modules are H0=F3 and H5=R⊕F3, the latter having F3 dimension10. The two summands of H5 carry a nine-step nilpotent block and a one-step block; the rank-one root specialization has instead β1=β2=β3=β4=1 and β5=2. It is not the modular homology.

This is an explicit local 1/8 complementary valuation ladder, analogous to [the parity-clock and CRT gate](https://github.com/eliottcassidy2000/each-problem/commit/66873635faa372cfcd5ecff764abb9164ffcf740) requiring one additional ternary register rather than just a residue label. The analogy is an information mechanism, not a proof of Collatz. [Gauss's convention audit](https://github.com/eliottcassidy2000/each-problem/commit/4ad740cb0f451ee95fd328913a98a6d5c11eb5fe) also cautions that repeating vertices changes the parent groups; all these calculations use distinct vertices.
