# Transfer 427 (S219): all-base mixed repunit/plus normal form and dyadic factorization fibers

Source [S219 Ford–Konyagin transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session219_fermat_totient_chanpak_20261107/ford/PROOF.md) proves the binary Mersenne relation R_2(6)=R_2(2)^2 R_2(3) and exact multiplicities. Extend to all integer bases b>=2 and include the plus ladder.

Write R_n=(b^n-1)/(b-1), n>=2, and P_n=b^n+1, n>=1, with R_1=1 only as an identity convention, never a factor. Use the standard Bang–Zsigmondy theorem (see cited [Glasby–Lübeck–Niemeyer–Praeger](https://doi.org/10.1017/S1446788715000269)): for b^n-1 there is a prime not dividing any earlier b^j-1 except n=2 with b+1 a power of two, and (b,n)=(2,6), for n>=2. Consequently R_n for every b>=3 are multiplicatively independent: cancel common factors in a purported equality and select the largest index. Its primitive prime gives a contradiction unless the only remaining index is n=2 with the exception. In that case R_2>1 alone is independent. For b=2 the source's single relation applies, and normalize index6 as two copies of2 and one of3. The argument works for signed integer exponent vectors by moving negatives to the other side.

**Mixed law.** Every P_n=R_(2n)/R_n. In a signed exponent register replace P_n by +1 at 2n, -1 at n (ignore 1). For b>=3 the resulting vector completely determines the mixed product, even though some entries can be negative. For b=2 additionally replace the signed R6 coefficient by twice at2 and once at3. Thus all mixed multiplicative relations are generated, as group relations, by P_n R_n=R_(2n) and the single binary exceptional relation. This does not assert that every relation can be implemented by intermediate nonnegative factor lists without cancellation.

The plus-only family is independent for b>=3: in any equality cancel common P_n then choose largest n with unmatched factor; the signed R_(2n) coefficient cannot come from an earlier P or a negative lower R. For b=2, normalize P_3=9=P_1^2, then the same proof works since largest unmatched n other than3 yields 2n not6. Hence the only plus-family relation is P_3=P_1^2 at base2, and in particular all base-b Fermat rungs P_(2^k) are multiplicatively independent for every b>=2. This concerns factorization among the named generators, not ordinary prime decompositions or infinitude of prime rungs.

**Exact finite fiber on dyadic chains** (b>=3). For a target mixed signed vector e_n, let y_n count P_n and r_n count R_n. The equations
r_n=e_n+y_n-y_(n/2) 1_(n even), n>=2
hold with nonnegative integer r_n,y_n and finite support. There is no r1 variable and y1 contributes at n2. The independent R basis proves these constraints are both necessary and sufficient. At the largest nonzero factor index, a plus P_n contributes positive e_(2n) unless a still larger plus occurs, so a finite fiber is solved chainwise downward from the highest occupied index: y_(n/2)<=e_n+y_n, r_n determined. Distinct odd roots of the doubling chains are independent; for the root1 chain omit R1. This is an exact integer-flow parametrization rather than numerical equality of marginal factor counts.

For any odd u>=3 and h>=0 the target R_(u*2^h) has exactly h+1 unordered mixed factorizations (tagged or numeric, since R and P coincide only for R2=P1):
R_(u*2^j) prod_(i=j)^(h-1) P_(u*2^i), j=0,...,h.
Indeed the signed vector has a single 1 at u2^h. Downward each y is 0 or1, and once zero no earlier plus can occur by the inequalities, leaving exactly one repunit terminal. Other doubling chains have zero vector, so both y and r vanish by the largest-index argument. Factor lengths h-j+1 are all different. Thus the mixed repunit family realizes every positive factorization multiplicity at EVERY base b>=3, with the special binary relation retained separately. No claim that the mixed generators are Hamilton counts, though the all-index factorization bookkeeping is relevant to the source's two-run compiler.

Archive links: [gcd Gaussian field](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/tournament_growth_gaussian_gf_runs_fermat_20261029.md), [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), [full divisor-prime selector](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/twelve_twenty_two_trace_20261029/ARCHAEOLOGY.md). Peer [one-swap grammar polylogarithmic absolute limitation](https://github.com/eliottcassidy2000/each-problem/commit/592dee7c549542774e205903100cca530d0e8fa4) also retains unique named multiplicative coordinates before counting products. The signed relation here is a complete arithmetic register, not a physical strong-board inverse.

19,380 bounded mixed factor multisets over bases2,3,4,7,15, indices through8, up to4 factors; exact BigInt product and normalized signed vector agree in both directions.
```js
let checks=0;for(let b of [2n,3n,4n,7n,15n]){
 let gen=[];for(let n=2;n<=8;n++)gen.push({type:"R",n,z:(b**BigInt(n)-1n)/(b-1n)});for(let n=1;n<=8;n++)gen.push({type:"P",n,z:b**BigInt(n)+1n});
 let byV=new Map(),byN=new Map(),x=Array(17).fill(0);
 function add(g,sign){if(g.type==="R")x[g.n]+=sign;else{x[2*g.n]+=sign;if(g.n!==1)x[g.n]-=sign}}
 function visit(i,k,z){let y=x.slice();if(b===2n){y[2]+=2*y[6];y[3]+=y[6];y[6]=0}let key=y.join(","),num=z.toString();if(byV.has(key)&&byV.get(key)!==num)throw Error("same vector different int");if(byN.has(num)&&byN.get(num)!==key)throw Error("missing relation");
 byV.set(key,num);byN.set(num,key);checks++;if(k===4)return;
 for(let j=i;j<gen.length;j++){add(gen[j],1);visit(j,k+1,z*gen[j].z);add(gen[j],-1)}}
 visit(0,0,1n);
}
console.log({checks})
```
