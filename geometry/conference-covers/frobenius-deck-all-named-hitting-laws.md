# The Frobenius deck has an exact source–target first-hit read

Use the [reconciled conference-cover setup](https://github.com/eliottcassidy2000/each-problem/commit/c2fbb47f8f2a70b9e18fcb92bc518370883a75ab) at q=r², r odd. The two base adjacencies are A and AU, with U the signed Frobenius involution and AU=UA. On the sign-even coordinates A is J−I and U is Π, the permutation x↦x^r fixing the subline and infinity. On the sign-odd coordinates A=C and U=sΠ, with s=−(−1)^((r+1)/2). Write E=J/(q+1).

For the simple walk P=A/q the two blocks of the full Green matrix G(z)=(I−zP)^−1 are
```
G_even(z)=E/(1−z)+(I−E)/(1+z/q);
G_odd(z)=(I+zC/q)/(1−z²/q).
```
For the twisted walk, keep all the even powers and apply U on every odd power. Equivalently the two blocks of G_tw−G are
```
(z/q)(I−Π)/(1−z²/q²);
(z/q) C(sΠ−I)/(1−z²/q).
```
Entry (x,ε),(y,η), with ε,η in {±1}, is half the even (x,y) entry plus εη times half the odd entry. These formulas follow by summing a geometric series using C²=qI. No unmarked spectral compression is needed.

For distinct sites i,j the first-hitting generating function is G_ij(z)/G_jj(z), for each of the two walks separately. This is the first-hit renewal decomposition, now giving every named source–target law. In particular if B=G_tw−G, the mean hitting time difference is 2(q+1)(B_jj(1)−B_ij(1)): expand the ratio at z=1, where every Green entry has identical pole 1/[2(q+1)(1−z)] for both graphs. The full walk and diagonal return comparison in the peer discussion is recovered as a special case.

## Exact number of incoming one-step distinctions

All incoming first-hit laws at a target j agree between graphs if and only if Uj=j as a *signed site*. In that case all powers agree on its column and the Green ratio proves full agreement. Otherwise A(U−I)e_j≠0 because A is invertible (its blocks have nonzero eigenvalues q,−1 and ±sqrt(q)). Both diagonals are zero at one step by loop freedom, so a differing entry witnesses a true incoming first-hit change.

More precisely, the number of sources whose one-step hit probability changes is
- zero when Uj=j;
- 2q when j is over a fixed projective index with s=−1, since antipodes have disjoint neighborhoods;
- q+1 when the projective index is moved, since two nonantipodal sites have (q−1)/2 common neighbors.

Thus for r≡3 mod4 a projectively fixed target has an unchanged *return* clock but its incoming laws change at 2q sources. This does not happen for r≡1 mod4. Direct finite-field replay at q=9,25 checked all 3,104 ordered source–target pairs for the one-step count and all 15,520 walk entries through time five.
