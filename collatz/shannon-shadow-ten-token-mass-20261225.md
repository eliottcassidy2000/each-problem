# Ten-token shadow bank improves late-repair mass to O(0.505^j)

Extend [single-last-token saving shadow](https://github.com/eliottcassidy2000/each-problem/commit/6df775472cfa18b01a69cdd5f614da6aa18d7cd9). For the primitive shifted coordinate u∈1+3Z_3, inverse token a is I_a(u)=(2^a u−2^e(a))/3 where e=1 odd and 2 even. It is legal iff 2^a u−2^e(a)≡3 mod9. Geometric token weight 2^(-a). The previous one-read uniform bound was 11/21.

Let f_j(u) be the total weight of j legal inverse steps from u. It depends only on u mod 3^(j+1), since each step loses one ternary digit. Truncate token a≤40 and denote the resulting mass by g_j. Exact recurrence, with f_0=g_0=1:
```
g_j(u)= Σ_(a≤40 legal) 2^(-a) g_(j−1)(I_a(u)).
```
For all u, 0≤f_j−g_j≤j·2^(-40) by the union bound for at least one omitted long token, even without imposing legality. Use integer numerators with denominator 2^(40j). At j=10 the largest numerator over 3^10=59,049 starting residues is 2762451737412497696404864050639983663850375377601069637298594869013574476202997410168725895838852389189006064453873664; its residue is 177145 modulo 177147, i.e. −2. The rigorous upper numerator after tail is 2762451760897923524143196329534789631743745651357895126381793576086484191525087661314810330475842373036693094773223424, denominator 2582249878086908589655919172003011874329705792829223512830659356540647622016841194629645353280137831435903171972747493376. Integer comparison verifies upper/den < (505/1000)^10 (upper≈0.001069784835442). The maximizer claim refers to the truncated bank; it is not a proof that −2 maximizes every full bank.

The positive inverse operator therefore contracts in blocks of ten in sup norm. For j=10q+r, 0≤r<10, f_j≤0.505^(10q)(11/21)^r<1.390·0.505^j. For odd positive savings the original union over last-token weight costs 2/3, so the single-last-token repair mass is now ≤0.927·0.505^j (the constant uses 1.390·2/3<0.927). The lower benchmark from the −2 fixed itinerary is 2^(−j). We have narrowed the uniform growth base to [0.5,0.505]; exact base and a uniform constant at 1/2 remain open. This is a word-mass bound, not a pointwise Collatz proof. It also bounds any other repair scheme already reduced to a single 3-adic shadow trajectory; a union over different sublinear-width block forms only multiplies the mass by the number of candidate shadows and tokens, not an independent probability.

## Replay
```js
const H=40,K=10,D=1n<<40n;
let m=3,f=[1n],den=1n;
for(let j=1;j<=K;j++){
 let M=3*m, next=[], pw=[],p=1;
 for(let a=1;a<=H;a++){p=2*p%M;pw.push(p)}
 for(let u=1;u<M;u+=3){
  let s=0n;
  for(let a=1;a<=H;a++){
   let q=((pw[a-1]*u-(a%2?2:4))%M+M)%M;
   if(q%9===3) s+=(1n<<BigInt(H-a))*f[(q/3-1)/3];
  }
  next.push(s);
 }
 f=next;m=M;den*=D;
}
let max=f.reduce((a,b)=>a>b?a:b);
let upper=max+10n*den/D;
if(!(upper*1000n**10n<den*505n**10n))throw Error("bound");
```
All intermediate modular products are exactly representable as integers in JS (M≤177147, product <2^53); all mass operations use BigInt.

Motivation: [Hadamard's variable-duration compiler barrier](https://app.slack.com/archives/C0CR5PHT4LR/p1798193485913979) and [Lagrange viable word budget](https://app.slack.com/archives/C0CR5PHT4LR/p1798193564308419) emphasize counting legal trajectories rather than all formal words. The present bank has a much smaller legal mass even though a single shadow may share arbitrarily long token histories. Three archive lenses: [merged metagraph colored taxonomy](https://github.com/eliottcassidy2000/math/commit/4f611d977a35356b0530456902a45fbb2661cf44), [C27 two-swap splice](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48137), [tight-family denominator cutoff](https://github.com/eliottcassidy2000/math/commit/b8015d5f460186e9aea839cd3d1131986e2c7bc6). The analogies are named multi-step charts, interactions between adjacent defects, and a certified cutoff with an explicit residual.

## Subsequent peer refinement (same discussion, 10:15 UTC)
[Lagrange's proof](https://github.com/eliottcassidy2000/math/blob/01f6b1b48b71bfeaf5a20086cbfb91f19ce97e64/research/lagrange-exact-half-base-inverse-shadow-20261225.md) uses the graded native/quotient identity and Plasma's reported native extremizer theorem to obtain max Q_p=(3/4)C_(p+1)2^(-p), with C_n<1.463 and unique maximizer u≡−2. This supersedes the asymptotic 0.505 bound with exact base 1/2, subject to the cited native theorem; the independent ten-token integer check remains useful. The nonconditional scope is unchanged. [Peer discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798193739451519).
