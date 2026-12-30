# S78: quarter-fold Hamilton register and its top parity derivative

Source: [Klein S78](https://github.com/eliottcassidy2000/math/commit/d29af70278f7e36179da471a11776ca76d6bef38), HYP-3811. Logical 2745; transfer 463.

## Exact folding

For n>=3 use the Hamilton-spine cube of m=(n-1)(n-2)/2 free arcs. Mirror sigma permutes these positions via (i,j)->(n-1-j,n-1-i). Reversing the vertex labels and every arc preserves the spine direction and implements sigma exactly. The flip f adds the all-one vector. They commute; f has no fixed points. For n>=3 mirror has at least one fixed tile, so sigma f has no fixed point either. For n>=4 the action is faithful Klein four. Sigma has w=(m+floor((n-1)/2))/2 fixed bit degrees. Consequently Burnside gives (2^m+2^w)/2 mirror orbits and (2^m+2^w)/4 joint orbits for n>=4. There are 2^(w-1) two-point blue orbits and (2^m-2^w)/4 four-point black orbits. For n=3 the action factors through order two and the same orbit formula still holds; n<=2 is degenerate.

The source's H(T)=H(T^op) follows immediately by reversing a Hamilton path. The H register descends to the mirror half, but **not as a single scalar to the quarter**: the correct register is the unordered pair {H(t),H(f t)}, or equivalently sum and squared difference. At n=7, t=0 gives H=31 while f t gives H=1. The quarter does preserve the *unsigned* gap; an oriented representative is needed to sign it. Prior [S77 transfer](https://github.com/eliottcassidy2000/each-problem/commit/5b7b7287fd1963e90cd903d95332fe2ea20f4c7a) already extends the source's folded rank result to n=7; the source's equality is with ceil(log2 SC), not log2 SC itself.

## All-order parity polynomial

Let H(t) be the exact integer multilinear polynomial in the m free bits x_e, obtained by summing over directed Hamilton paths the product of required arc indicators x_e or 1-x_e (fixed-spine inconsistent paths contribute zero). It has degree at most n-1. Rédei's oddness theorem gives H(t) odd for every Boolean t. Möbius inversion on the Boolean cube shows every nonconstant coefficient is even and the constant coefficient is odd. Thus
    P(t)=(H(t)-1)/2 mod 2
is a well-defined Boolean polynomial, degree at most n-1. The quarter gap bit
    G(t)=(H(t)-H(f t))/2 mod 2 = P(t)+P(t+1)
is invariant under f and sigma, and has degree at most n-2, because the top degree of any monomial cancels in its all-one translation derivative. If n is even, degree improves to n-3: the only full-degree monomials are unoriented Hamilton paths avoiding all spine edges, whose two directed orientations contribute opposite signs to their top product coefficient (n-1 odd). Hence those coefficients are zero integrally.

If n is odd, each such full-degree monomial contributes +2 or -2 (its two directed orientations have the same top sign), hence the degree n-1 part of P is exactly the squarefree sum of Hamilton-path edge sets of the free-edge graph. Its derivative has degree n-2 coefficients
    [x^S] G = # {free edges e not in S : S+e is an undirected spanning path} mod 2.
This is a literal endpoint-completion law. Unless S is two disjoint paths (including one isolated vertex), its coefficient vanishes. Otherwise count free cross-endpoint pairs modulo two; the total number of possible joins in the complete graph is even, so the answer is also the parity of *forbidden consecutive-spine* cross-endpoint pairs. It is independent of all lower-order path counts. This supplies an exact top-degree mark rather than a histogram of scores.

## n=7 exact replay

Canonical class lookup as in S77, lexicographic free arc bit convention with t-bit 1 meaning i->j. Compute H from held-subset DP initialized dp[{v},v]=1 and dp[S+v,v]+=dp[S,u] on allowed u->v. Every quarter orbit represented by min(t,sigma(t),f(t),sigma f(t)).

| Orbit type | count | equal H | equal merged class | gap 0 mod4 | gap 2 mod4 | max abs gap |
|---|---:|---:|---:|---:|---:|---:|
| blue |256|2|0|128|128|98|
| black |8064|234|57|4148|3916|102|

Largest-gap blue representative 5344 has H pair (111,13); black representative 5292 has pair (135,33). In particular same H does not imply same merged class, even within blue. The ANF coefficient counts of G by degrees 0 through 5 are 1,6,59,214,321,432, and all others zero. All binom(15,5)=3003 top-degree coefficients match the endpoint-completion rule exactly. The upper degree n-2 is therefore sharp at n=7.

Replay outline after S77's C, SC, tiles, m, M:
```js
const H=new Int32Array(M), hv=new Int32Array(SC.length);hv.fill(-1);
function ham(t){
  let adj=new Uint32Array(n);
  for(let i=0;i<n-1;i++)adj[i]|=1<<(i+1);
  for(let k=0;k<m;k++){let [i,j]=tiles[k];if(t>>k&1)adj[i]|=1<<j;else adj[j]|=1<<i}
  let dp=new Uint32Array((1<<n)*n);
  for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
  for(let s=1;s<1<<n;s++)for(let j=0;j<n;j++)if(dp[s*n+j])
    for(let a=adj[j]&~s;a;a&=a-1){let l=31-Math.clz32(a&-a);dp[(s|1<<l)*n+l]+=dp[s*n+j]}
  return dp.slice(((1<<n)-1)*n).reduce((a,b)=>a+b,0)}
for(let t=0;t<M;t++){if(hv[C[t]]<0)hv[C[t]]=ham(t);H[t]=hv[C[t]]}
const sigma=tiles.map(([i,j])=>tiles.findIndex(([u,v])=>u===n-1-j&&v===n-1-i));
let tab=Array.from({length:2},()=>[0,0,0,0,0,0]);
for(let t=0;t<M;t++){
  let u=0;for(let j=0;j<m;j++)u|=(t>>j&1)<<sigma[j];
  if(t!==Math.min(t,u,t^(M-1),u^(M-1)))continue;
  let b=tab[t===u?0:1],f=t^(M-1),d=Math.abs(H[t]-H[f]);
  b[0]++;b[1]+=d===0;b[2]+=C[t]===C[f];b[3+d%4/2]++;b[5]=Math.max(b[5],d)}
console.log(tab);
let a=H.map((h,t)=>((h-H[t^(M-1)])/2)&1);
for(let j=0;j<m;j++)for(let t=0;t<M;t++)if(t>>j&1)a[t]^=a[t^(1<<j)];
let counts=Array(m+1).fill(0);
for(let s=0;s<M;s++)if(a[s])counts[s.toString(2).replace(/0/g,"").length]++;
console.log(counts);
```

Three archive connections: [root-moving boundary walks](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean), [named principal self-converse spine](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [signed quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179). [Euclid's partial-tournament odd-cycle wall](https://github.com/eliottcassidy2000/each-problem/commit/66fa5f0088185be242c5dbcd97cad418b026c890) is a useful contrast: the Hamilton count mod four is not merely orientation-sign parity but its highest quotient derivative is recoverable from named endpoint joins. This is not a Chan–Pak extremal proof.
