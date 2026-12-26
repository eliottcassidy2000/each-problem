# Transfers 779–781: named score + triangle-pair observer fails strongly from order 16

The [small-order score/pair census and disjoint-flip obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798253289408589) do not extend to general Hamilton reconstruction. There is a pair of strong tournaments at **every order \(n\ge16\)** with identical named outdegrees and identical named cyclic-triangle counts through each unordered pair, but different Hamilton path counts. A separate regular counterexample exists already within the doubly regular class at order 19. This does not determine the first possible failure between 9 and 16.

**Exact meaning of the observer.** Set \(A_{ij}=1\) for \(i\to j\), with \(A\) skew, diagonal zero, \(s=A\mathbf1\), and \(D=\operatorname{diag}(s)\). Write \(\lambda_{ij}\) for cyclic triangles through \(\{i,j\}\). The pair test on a third vertex \(k\) is \((1+A_{ij}A_{jk})(1+A_{ij}A_{ki})/4\). Summing gives
\[
 4\lambda_{ij}=n+(A^2)_{ij}+A_{ij}(s_j-s_i)\quad(i\ne j).
\]
Thus given \(s\), this observer is exactly the row Gram matrix of \(D-A\): the diagonal is \(s_i^2+n-1\), the off-diagonal is \(n-4\lambda_{ij}\). In a doubly regular tournament \(A^2=J-nI\), and all these data are constant at fixed order. This is stronger than mere skew cospectrality.

**Strong inflation starting at 16.** Take the two literal [McKay doubly regular order-15 words](https://users.cecs.anu.edu.au/~bdm/data/drtourn15.txt), in upper-triangular row order, 1 for the forward arc.
~~~
111111100000001110001111000100111010011101101011101010011101000100111010010111110100010110001011001010101
111111100000001110001111000100111010011110100111100110101101001000111001010111110100100110101011001010101
~~~
They are regular, all pair counts are four, and the row at label 0 agrees. Both founders have \(H=198335025\). Add a transitive module \(X\) of \(t\ge1\) new sites, with \(0\to X\) and \(X\to i\) for \(i=1,\ldots,14\). Each new cyclic triangle consists exactly of \(x\in X\), 0, and an old \(i\ne0\) with \(i\to0\), independent of which founder is used. Consequently the pair bank, even for every old/new pair, agrees on all labels. Named scores agree by construction. Regularity implies the two old tournaments are strong (otherwise the first ordered SCC has compulsorily higher aggregate outdegree); the enlarged tournaments are then strong since 0 feeds \(X\), and \(X\) feeds other old vertices.

Remove \(X\) from a Hamilton path. In the old permutation it can occupy a starting run and/or one run just after 0. No other in-arc enters \(X\). Let \(C_j\) count old permutations with a choice of \(j\) occupied runs for which the old arcs outside the runs and the incident arcs of occupied runs are valid. For \(t\ge1\),
\[
 H_t=C_1+(2^t-2)C_2.
\]
One run admits only the increasing order of the transitive module. With two runs, each nonempty proper subset specifies the first run, the remainder goes into the second, and the ordering within each is forced. In particular \(C_1=H_1\), \(C_2=(H_2-H_1)/2\), computed by the exact subset DP below. The two pairs \((C_1,C_2)\) are \((524094993,314194410)\) and \((524104341,314202915)\). Hence the Hamilton gap is
\[
 H_t(B)-H_t(A)=8505\,2^t-7662>0.
\]
Unlike the seven-site Pasch inflation, this collision preserves the named scores as well as the entire named pair bank. Direct \(t=3\) replay also matches the formula.

**A regular collision at order 19.** The two [order-19 catalogue words](https://users.cecs.anu.edu.au/~bdm/data/drtourn19.txt) both have signed scores zero and \(A^2=J-19I\) at every named entry. Their \(H\) values are \(1172695746915\) and \(1172732961771\). The regular gap is \(37214856\). Thus the observer can fail in a completely uniform pair-count regime without any degree correction.

**Reproducible subsets.** Given each word and size, form \(\mathrm{out}_i\), the outgoing-neighbor bit mask; initialize \(D[\{i\},i]=1\), and for each subset \(S\) and \(i\in S\) add \(D[S,i]\) to \(D[S\cup\{j\},j]\) for every \(j\in\mathrm{out}_i\setminus S\). The final sum over endpoints counts literal Hamilton paths. JavaScript implementation:
~~~js
function calc(w,n){let out=new Uint32Array(n),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(w[k++]==="1")out[i]|=1<<j;else out[j]|=1<<i;const all=(1<<n)-1,dp=new Float64Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let m=1;m<=all;m++)for(let ends=m;ends;ends&=ends-1){let i=31-Math.clz32(ends&-ends),c=dp[m*n+i];if(!c)continue;for(let bs=out[i]&~m;bs;bs&=bs-1){const j=31-Math.clz32(bs&-bs),idx=(m|1<<j)*n+j;dp[idx]+=c;if(!Number.isSafeInteger(dp[idx]))throw "overflow";}}return Array.from(dp.slice(all*n)).reduce((a,b)=>a+b,0);}
~~~
The largest reported count is below the safe integer threshold and the replay checks each update. To build the inflation word, after each original row \(i\) append \(t\) copies of 1 if \(i=0\), otherwise \(t\) zeroes, and finally append \(\binom t2\) ones for the order on \(X\). Each catalogue word is independently checked for row sums zero and \(A^2=J-nI\), not inferred from its filename.

## Archive receipts

- [779 / S143: harmonic and alternating partition evaluations](https://github.com/eliottcassidy2000/math/commit/6242eea8384362c4146a4572e61ff3ec9ea49054). The numerical coincidence \(945=5\cdot189\) does not make a zeta value a tournament invariant. Also the signed fugacity evaluation still includes every packing term of degree at least two when present; \(1-2m\) only applies to a conflict graph with independence number at most one. Our Hamilton gap is a literal higher-order discrepancy, not a coincidence between scalars.
- [780 / S144: softmax normalizer versus cycle sum](https://github.com/eliottcassidy2000/math/commit/a884984a162df3bf63a2608fc0311d7629f8689f). Both can be written as weighted partition sums; their microstate spaces and weights differ. The present calculation obtains an exact sum precisely by specifying the occupied runs and the number of assignments for each, not just renaming a weight.
- [781 / S145: contact maps and named triangle terms](https://github.com/eliottcassidy2000/math/commit/281009c2da4eeb85b42b6af028d4c0c4df0a9973). Pairwise contact data and a literal ternary contraction are different observables; the tournament example proves this in its own model and makes no biological or model-performance claim. The [missed joint interaction atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) anticipates the separation: a named Gram matrix can retain every pair and still lose the global operation.
