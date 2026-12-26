# All even bundles cancel in pinned interval heat; the first residual is a quintet

**Scope:** Formal Hamilton heat on an ordered list of interval modules. Intermodule arcs have forward weight p=(1+z)/2 and backward weight q=(1−z)/2. Each internal pair has arbitrary bounded complementary weights, including deterministic arcs and mixed pins. No backward Markov law and no absolute Chan–Pak claim.

This continues the [pinned-spine pole theorem](https://github.com/eliottcassidy2000/each-problem/commit/cca05964e9e9d5fcbf1cd6f2341e50eae921e940) and the peer's [critical arbitrary-module triple multiplier](https://app.slack.com/archives/C0CR5PHT4LR/p1798326172911269). The cubic approximation misses a quintet census, an explicit pair-overlap term, and the falling-factorial correction.

## 1. All even sizes vanish, not only pairs and quartets

Use commuting square-zero variables x_i. For one module let X=diag(x_i), A its loopless matrix of directed weights, and P=Σ_(S nonempty) H(S)x_S where H is the total directed Hamilton-path weight. Then the walk series 1ᵀX(I−AX)⁻¹1 is P because repeated vertices vanish. By the determinant lemma and A+Aᵀ=J−I,

    1+P(X) = det(I+(I+Aᵀ)X)/det(I−AX)
           = (∏(1+x_i)) det(I+AX)/det(I−AX).

For the last step factor I+X on the right, use X(I+X)⁻¹=X, then transpose and apply det(I+UV)=det(I+VU). In particular (1+P(X))(1+P(−X))=1. Put

    Λ(X) = [log(1+pP(2X))−log(1+qP(2X))]/(2z).

The numerator is odd under X→−X: the ratio being logged is (q+pF)/(p+qF) for F=1+P(2X), and F→F⁻¹ inverts this ratio. The removable z=0 case follows by continuity. Thus every even λ(S)=[x_S]Λ is exactly zero, also for mixed pins. Singletons are 1. The logarithm expansion gives |λ(S)|≤|S|! C^|S| on the compact parameter regions below, since the ordered set partitions of given part sizes contribute at most |S|! times a composition-dependent constant.

Solving the ending-module recurrence g_i=P_i(1+p Σ_(j<i)g_j+q Σ_(j>i)g_j) in prefix sums gives Σg_i=(D−1)/(p−qD), D=∏(1+pP_i)/(1+qP_i). After scaling X→2X and dividing by 2, this is f(ΣΛ_i) with f(t)=(e^(2zt)−1)/(2(p−q e^(2zt))). Writing f_m=[t^m]f(t), the normalized heat is consequently the sum over disjoint nonsingleton bundles of ((n−d)!/n!) f_(n−d) times their λ-products, with d=Σ(|S|−1). All unused vertices are singleton bundles.

For deterministically pinned tournaments put u=pq and let c(S) be the number of cyclic triples in S. The local coefficients are

    λ_3(S)=2(z²−1)+8·1[S cyclic],
    λ_5(S)=16[H(S)−1−2c(S)−(2+4c(S))u+24u²].

For the second identity, let F_j=[x_S]P^j. For five sites these are H(S), 2ΣH_4+2ΣH_3, 6ΣH_3+90, 240, 120. Use ΣH_3=10+2c and ΣH_4=5+4c. For the latter, the four-site cases have (c,H)=(0,1),(1,3),(2,5), also verified exhaustively below. The even-size determinant cancellation itself requires no discrete orientation hypothesis.

## 2. Quantitative next-order pole factor at bounded total cubic budget

Suppose Σ b_i³/n²=O(1) for module sizes b_i and put L=max b_i, ε=L/n=O(n^(−1/3)). For a pole r of the full-noise EGF put y_S=λ(S)r^(|S|−1)/n^(|S|−1) and define

    T=Σ_|S|=3 y_S,       Q=Σ_|S|=5 y_S,
    I=Σ_(ordered triples S,U with S∩U nonempty) y_S y_U,

including S=U in I. Near the first-return threshold retain the two nearest poles, and at z=0 retain just r=1. For each of these poles its unpinned coefficient contribution is multiplied by

    exp(T) [1 + Q − I/2 + (2T²+T)/n] + O(ε⁴+n⁻²).

The error is uniform on a fixed real compact neighborhood of the threshold (and at z=0). In particular it is O(n^(−4/3)) throughout the bounded cubic regime, or O(n⁻²) if L=O(√n). The actual-mean ratio uses the same corrected denominator at z=0. This result concerns the profile, not an expansion of the first root at a grazing contact.

For proof, the total absolute size-s activity is O(C^s Σ b_i^s/n^(s−1))=O(C^s ε^(s−3)). The factor n^d(n−d)!/n!≤e^d only changes C in these absolute estimates. The exponential majorant proves that all sizes ≥7 and two or more quintets cost O(ε⁴). A single quintet contributes e^T Q up to O(ε⁴+n⁻²): a site is in triples of total absolute activity O(ε²), and the total size-five activity is O(ε²). Triples without a quintet give e^T before enforcing disjointness. The first forbidden overlap subtracts e^T I/2. For any ordered k-tuple the remainder is bounded by the number of pairs of distinct forbidden-overlap indicators that occur. If those indicators are on disjoint pairs of indices, use the squared absolute overlap mass O(ε⁴); if they share an index, use maximum incident mass O(ε²) twice. Summing the resulting polynomial in k against the exponential majorant yields O(ε⁴).

For d=2k≤n/2 the factorial factor is 1+d(d−1)/(2n)+O((d+1)^4 e^(C d)/n²), by expanding −Σ_(j<d)log(1−j/n); the tail k>n/4 remains smaller than any power via k!. The first correction sums to e^T(2T²+T)/n since d(d−1)/2=2k(k−1)+k. Its interaction with a quintet or forbidden overlap is O(ε²/n), bounded by O(ε⁴+n⁻²). After the two nearest simple poles are removed from f, a common strictly larger radius relative to |r| bounds the remaining coefficients locally uniformly, including the finitely many small indices. Applying the same absolute exponential majorant on that radius leaves an exponentially smaller remainder. The limiting f at z=0 is t/(1−t), so its coefficient is exactly 1 and the same bundle computation applies.

## 3. A growing pair where only the quintet term separates

On five named sites take the two masks 69 and 74 in lexicographic edge order, bit 1 reversing the default i→j when i<j. They have the same named cyclic-triple degrees (2,3,2,2,3) but H=15 and 13, respectively. Replace each site by a transitive interval of size b, forming one pinned module of size 5b; place this module among singleton modules. Then the two boards have equal T and I at every z. Cyclic triples in the blow-up choose one vertex from each of a cyclic founder triple. Among ordered founder cyclic-triple pairs the intersection-size counts coincide: equality at size 3 is the identical-pair count, size 2 corresponds to complement edges sharing a vertex and is read by their degrees, and size 1 is then the remaining count. For intersection size j the pair of fine triples shares an actual vertex in exactly b⁶[1−(1−1/b)^j] choices. Mixed cyclic/all-triple overlap terms also depend only on the number of fine cyclic triples.

For induced five-site subsets, sum the Hamilton differences by the multiplicity pattern of the five fibers. All patterns with a repeated fiber sum to zero; pattern (1,1,1,1,1) gives 2. Thus the λ_5 sum differs by exactly 32 b⁵, independently of z. In the pole bracket the named difference is ΔQ=32 b⁵r⁴/n⁴. Taking b asymptotic to c n^(2/3) isolates a genuine n^(−2/3) term beyond the same cubic and overlap census. This is a statement about the difference of pole multipliers, not a claim that the real oscillatory sum never cancels.

### Exact small replay

```javascript
function test(mask,m) {
  const I=m.flatMap((c,i)=>Array(c).fill(i)),N=I.length;
  const k=Array.from({length:m.length},()=>[]); let p=0;
  for(let i=0;i<m.length;i++)for(let j=i+1;j<m.length;j++)k[i][j]=p++;
  const A=(i,j)=>i===j?false:I[i]===I[j]?i<j:
    Boolean((I[i]<I[j]?1:0)^((mask>>k[Math.min(I[i],I[j])][Math.max(I[i],I[j])])&1));
  const dp=[],d=Array(N).fill(0);
  for(let s=1;s<1<<N;s++){
    dp[s]=I.map((_,j)=>{
      if(!(s>>j&1))return 0;
      const t=s^(1<<j);
      return t?dp[t].reduce((a,w,i)=>a+(A(i,j)?w:0),0):1;
    });
  }
  for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(let k=j+1;k<N;k++){
    const e=+A(i,j)+ +A(j,k)+ +A(k,i);
    if(e===0||e===3){d[i]++;d[j]++;d[k]++;}
  }
  return [dp.at(-1).reduce((a,b)=>a+b,0),d];
}
for(let m=0;m<64;m++){
  const [h,d]=test(m,[1,1,1,1]);
  if(h!==1+2*d.reduce((a,b)=>a+b,0)/3)throw Error("four-site identity");
}
const a=test(69,[1,1,1,1,1]),b=test(74,[1,1,1,1,1]);
if(String(a)!=="15,2,3,2,2,3"||String(b)!=="13,2,3,2,2,3")throw Error("founders");
const by={};
function visit(m,r){
  if(m.length<4){for(let i=0;i<=r;i++)visit([...m,i],r-i);return;}
  m=[...m,r]; const k=m.filter(Boolean).sort((a,b)=>b-a).join("");
  by[k]=(by[k]??0)+test(69,m)[0]-test(74,m)[0];
}
visit([],5);
for(const [k,v] of Object.entries(by))if(v!==(k==="11111"?2:0))throw Error(k);
```

Archive lenses: the [dyadic equal-center Pollock shell](https://github.com/eliottcassidy2000/math/commit/e7ae72e2eff33db75ace24bdabee8a4c6c4287a0) suggests pairing the two signs before pricing surviving layers. The [scale-sensitive off-resonance correction](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e) suggests retaining ε instead of using a size-free tail. The [flip witness cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3) distinguishes a new obstruction from the old projection, as the quintet here survives the entire named triple-degree ledger.
