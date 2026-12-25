# First odd excess: twisted alternating maximizers for a growing number of lanes

2026-12-25; chronological transfer 302. [Pinned two/three-lane source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_first_excess_two_three_lanes/README.md). We extend its fixed-lane result to every fixed lane count r for large radix b, and a simultaneous exponential range in r. This concerns binary digit convolution, not pi's actual digit supply.

Let b>=3, r>=2, m=2b-1, M=b^r+1, C=binom(m,b-1), D=binom(m,b-2), E=binom(m,floor(b/2)). Let F(t)=sum of product binom(m,k_i) over 0<=k_i<=m with sum k_i b^i ≡ t mod M. This is the m-fold binary cube convolution on the alternating radix quotient.

**Theorem.** Provided

    6r E < C-D,
    2r m <= C,
    3r^2 m^2 < C-D,

all global maximizers are the following distinct residues of central words c_i∈{b-1,b}. The adjacent relations are c_i != c_(i+1) for i<r-1 and c_(r-1)=c_0 at the wrap. For odd r, satisfy every relation: exactly two words. For even r, satisfy all but one: exactly 2r words. In either case all tied words belong to one complemented-rotation orbit. Define

    L = [[1,C,0],[0,C,1],[0,D,m]],
    J = [[0,0,1],[0,1,0],[1,0,0]].

The maximum is tr((LJ)^r) for odd r and tr((LJ)^r J) for even r. In particular the hypothesis holds for all sufficiently large b uniformly for 2<=r<=2^(eta b), for any fixed eta<2(1-H_2(1/4))=0.377443751... (H_2 is binary entropy). The finite control below suggests validity well outside this range but does not prove it.

## Proof: eliminate noncentral via a unique high digit bank

Choose a high interval of b consecutive digits from floor(b/2) through floor(b/2)+b-1; weights of all outside digits are at most E by reflection of binomial coefficients. There is at most one all-high vector for any t: difference of two such radix sums has magnitude <=b^r-1<M, and after subtracting the low endpoint the encoding is a usual base-b digit string. If t carries no central word, its all-high contribution if present is at most D C^(r-1).

There are at most three possible literal lifts of t, since the sum lies in [0,3M). At any lift, digits are recovered from the lowest position by taking the current integer mod b and dividing after subtraction; there are at most two legal digits, at most one high and at most one low (the full digit alphabet has exactly 2b elements, while high interval has one representative of every residue mod b). For any chosen position at which a low digit occurs, the total weight of the entire lift's such paths is bounded by E(C+E)^(r-1): the other r-1 choices have outgoing weight sum <=C+E, independent of residue and branch. Thus

    F(noncentral) <= D C^(r-1) + 3r E (C+E)^(r-1).

From 6rE<C-D<=C, rE/C<1/6, hence (1+E/C)^(r-1)<2 and the RHS<C^r. Every central residue has at least C^r. This proof avoids treating a normalized anti-trace as uniform and permits exponentially many lanes.

## Exact three-state central anti-trace

For central c, each k vector at its residue corresponds bijectively to integer carries h_i with h_r=-h_0 via k_i=c_i+b h_(i+1)-h_i. To see integrality set h_0=-j if sum(k_i-c_i)b^i=jM, then recurse by divisibility at each digit; telescoping gives the wrap sign. Since |k_i-c_i|<=b, choose an index h_j of maximal absolute value H; its predecessor exists with equal or smaller size even across the sign-twisted wrap. Then (b-1)H<=b, so H<=1 for b>=3. Thus precisely three carry states suffice. For c_i=b-1 the row-to-column weight matrix is L (indices -1,0,1); for c_i=b it is J L J by complement. The boundary is exactly tr(product M_i J), not a periodic trace.

Let A(c) be the number of satisfied adjacent relations (including the twisted wrap). Zero carry gives C^r. A carry supported at a single index has exactly one nonzero sign available due to the incoming central digit (weight 1), and its outgoing weight is C for a satisfied adjacency or D for an unsatisfied one, with sign reversal at the wrap. Therefore

    F(c)=C^r + C^(r-2)[rD+A(c)(C-D)] + R(c).

Every path with j>=2 nonzero carry sites has j transitions ending at nonzero states, each of weight <=m (all are endpoint or next-to-endpoint binomial coefficients); the other r-j transitions are <=C. At most binom(r,j)2^j paths have this support size. Thus

    0<=R(c)/C^r <= (1+2m/C)^r-1-2rm/C
      <= (2rm/C)^2 exp(2rm/C)/2 <= 6r²m²/C².

The twist forces the number of unsatisfied adjacencies to have parity opposite to r: after all ordinary flips the seam must have equal bits. The maximum A is r if r odd and r-1 otherwise; all lesser A differ by >=2. The first-order gap is at least 2(C-D)C^(r-2), strictly larger than the whole upper residual by hypothesis. Hence only maximal-A words maximize. The symmetry t->bt +/- a fixed offset induced by moving the wrap and complementing its digit acts transitively on them (specifically t->m+bt mod M by rotation of k, so also of central words). For odd r it exchanges the two alternating words; for even r it marches the unique unsatisfied contact around all r positions and flips the starting bit after a full revolution. Taking the alternating ordinary representative gives the stated trace formulas.

Finally Stirling's estimate gives log_2(C/E)=2b(1-H_2(1/4))+O(log b) and C-D=2C/(b+1). All three strict conditions follow uniformly for r<=2^(eta b), eta as above, since eta<1 as well. This is a simultaneous many-lane theorem, not a fixed-r expansion with an unspecified cutoff.

## Replay

Exact central anti-trace tests 80 pairs b=3..12, r=2..9, evaluating every central word; all winning patterns were the stated ones. Full integer residue convolution verified all 24 pairs b=3..8, r=2..5 (72,008 residue reads), including noncentral exclusion in these small cases even where the sufficient bound fails.

```js
console.log((()=>{
function choose(n,k){let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
function mul(A,B){return A.map((row,i)=>row.map((_,j)=>row.reduce((s,x,k)=>s+x*B[k][j],0n)))}
function census(b,r){let C=choose(2*b-1,b-1),D=choose(2*b-1,b-2),m=BigInt(2*b-1),L=[[1n,C,0n],[0n,C,1n],[0n,D,m]],H=L.slice().reverse().map(row=>row.slice().reverse()),best=null,win=[],bad=0;let maxA=r-(r%2===0?1:0);for(let w=0;w<2**r;w++){let P=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]],A=0;for(let i=0;i<r;i++){let x=w>>i&1,y=w>>((i+1)%r)&1;if(i===r-1?(x===y):(x!==y))A++;P=mul(P,x?H:L)}let F=P[0][2]+P[1][1]+P[2][0];let base=C**BigInt(r)+C**BigInt(r-2)*(BigInt(r)*D+BigInt(A)*(C-D)),err=F-base;if(err<0n||err>3n**BigInt(r)*m*m*C**BigInt(r-2))throw Error("bound");if(best===null||F>best){best=F;win=[w]}else if(F===best)win.push(w);if(A===maxA)bad++}return {b,r,max:String(best),winners:win.length,expected:bad,match:win.every(w=>{let A=0;for(let i=0;i<r;i++){let x=w>>i&1,y=w>>((i+1)%r)&1;A+=(i===r-1?(x===y):(x!==y))?1:0}return A===maxA}),C:String(C)}}
let runs=[];for(let b=3;b<=12;b++)for(let r=2;r<=9;r++)runs.push(census(b,r));return {cases:runs.length,fail:runs.filter(x=>!x.match||x.winners!==x.expected),sample:runs.filter(x=>x.b===3||x.b===10).slice(0,16)}
})());
```
```js
console.log((()=>{
function choose(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
let cases=[],pairs=0;for(let b=3;b<=8;b++)for(let r=2;r<=5;r++){let M=b**r+1,m=2*b-1,w=Array.from({length:m+1},(_,k)=>choose(m,k)),F=Array(M).fill(0n);F[0]=1n;for(let i=0;i<r;i++){let G=Array(M).fill(0n),s=b**i;for(let j=0;j<M;j++)if(F[j])for(let k=0;k<=m;k++)G[(j+k*s)%M]+=F[j]*w[k];F=G}let best=F.reduce((a,b)=>a>b?a:b,0n),W=F.flatMap((x,j)=>x===best?[j]:[]);let expected=[];for(let mask=0;mask<2**r;mask++){let A=0,t=0;for(let i=0;i<r;i++){let x=mask>>i&1,y=mask>>((i+1)%r)&1;A+=(i===r-1?x===y:x!==y)?1:0;t+=(b-1+x)*b**i}if(A===r-(r%2===0?1:0))expected.push(t%M)}W.sort((a,b)=>a-b);expected.sort((a,b)=>a-b);if(String(W)!==String(expected))throw Error([b,r,W,expected]);pairs+=M;cases.push([b,r,W.length])}return {cases:cases.length,boardResidues:pairs}
})());
```

Three independently sampled archival lenses:
- [42→43 Sylvester product-plus-one transition](https://github.com/eliottcassidy2000/math/commit/cd687f9da24ef3a239aa35ad8594ab25e593c943) inspires looking at the first excess and the +1 modulus. This numerical/structural motif is not an assertion that 42 is a universal information cutoff.
- [Codex S255 divisor-loaded counterexample and normalized arc repair](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44193-L44221) suggests using a normalized high/low weight bound rather than an absolute count of possible carries.
- [Klein S322 ladder locking and guarded prune](https://github.com/eliottcassidy2000/math/commit/c44dc34aad7a8b9cb6059af45f03a38f59b8cf58) motivates checking the literal wrap escape branch before pruning rare digit paths.
The peer's [odd-conditioned run-cap mixed orbit extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798178735422419) separates exceptional clock lengths before the asymptotic; here the wrapped anti-involution imposes precisely the one-contact defect for even length. A candidate Collatz use is to keep explicit signed carry states (not to assume the physical trajectories have this static convolution), and a candidate Chan–Pak use is to distinguish complementary contact-slot patterns. Neither target is proved.
