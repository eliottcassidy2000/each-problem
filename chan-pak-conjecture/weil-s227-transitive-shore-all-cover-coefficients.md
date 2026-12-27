# Separated transitive shores: all graft coefficients and sharp factorial tariffs

2026-12-27, transfer 435. Source [S227 set-root graft](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session227_chan_pak_constructions_20261108/multiroot/PROOF.md). Its unequal-shore top coefficient was only lower bounded. We compute all coefficients at once for its separated transitive source.

Let A be transitive with r>=1 roots R followed by c>=1 nonroots C. Between nonempty gadget B and A put B→R, C→B. For j>=0 define P(n,j)=j!*S(n,j), with S the Stirling numbers of the second kind, including P(0,0)=1. Thus P(n,j) counts assignments of n labelled vertices to j ordered nonempty runs. For l>=1 let F_B(l) count ordered nonempty spanning l-path covers. The exact graft count is sum c_l F_B(l), with
```
c_l = sum_(i,j=0,1)
 [P(r,l-1+j)+i P(r,l+j)] [P(c,l-1+i)+j P(c,l+i)].
```
The coefficient is zero for l>min(r,c)+1, as in S227. In particular for m=min(r,c), M=max(r,c), the exact top coefficient is
```
c_(m+1)=m! [m! S(M,m)+(m+1)! S(M,m+1)].
```
The second summand gives the missing unequal-shore contacts.

Proof. Fix exactly l nonempty runs of B in a directed Hamilton path of the graft. There are l-1 internal A runs; each starts in R and ends in C. Let i mark an initial A run before the first B run and j mark a final A run after the last B run. The initial run, if any, ends in C and may include R; final starts in R and may include C. Within each A run the vertex order is forced by transitivity, all R vertices followed by C vertices. Assign R to its l-1+j mandatory bins and, if i=1, its additional optional bin. This yields the first bracket. Assign C independently to l-1+i mandatory bins plus j optional. All paths are uniquely reconstructed by ordering each bin and supplying a chosen ordered cover of B. Summing the four boundary choices proves the identity. At top l=m+1 one bracket has mandatory m or more slots for only m vertices; only cases permitting exactly m nonempty bins survive. This gives the stated top formula (the second term vanishes when r=c).

**Sharp arithmetic tariff.** For all l the displayed coefficient is divisible by ((l-1)!)^2. This follows termwise from both P factors. Independent permutation of the l nonempty ordered paths acts freely, so F_B(l) is divisible by l!. Thus for every separated transitive source and every actual gadget, the l-run contribution is divisible by l!((l-1)!)^2. The universal divisor is exact for each l>=2: choose r=c=l-1 and B=transitive of order l; then c_l=((l-1)!)^2 and F_B(l)=l!. For l=1 the divisor is1; strong edge source c1=3 and separated (1,2) source c1=5 show gcd1.

Consequently modulo p^a all run modes with v_p(l!)+2v_p((l-1)!)>=a can be discarded uniformly in r,c,|B|, even when interface size grows without bound. This is stronger than merely using F_B(l)'s l! divisor; the exact per-mode sharpness is not an assertion about minimal total scalar observations. In particular mod p all l>=p vanish in actual separated-shore scalar counts; higher powers retain a sharply limited number of modes from this common factorial tariff. No general modular occupancy follows.

Replay enumerates each A permutation and legal occupied slots directly, separately from the Stirling formula. All 102 coefficients for r+c<=9 agree; example (r,c)=(2,4) gives (47,173,100), including 100 rather than the old lower bound 28 for third run.
```js
function fact(n){let x=1;for(let i=2;i<=n;i++)x*=i;return x}
function S(n,k){if(n===0)return k===0?1:0;if(k<=0||k>n)return 0;return S(n-1,k-1)+k*S(n-1,k)}
function P(n,k){return k<0?0:fact(k)*S(n,k)}
function formula(r,c,l){let tot=0;for(let i=0;i<=1;i++)for(let j=0;j<=1;j++)tot+=(P(r,l-1+j)+i*P(r,l+j))*(P(c,l-1+i)+j*P(c,l+i));return tot}
function brute(r,c){let n=r+c,co=Array(Math.min(r,c)+2).fill(0);function visit(p,left){if(left.length){for(let k=0;k<left.length;k++)visit([...p,left[k]],left.slice(0,k).concat(left.slice(k+1)));return}let mand=0,opt=0;if(p[0]<r)opt++;if(p[n-1]>=r)opt++;for(let i=0;i<n-1;i++){let elig=p[i]>=r&&p[i+1]<r,back=p[i]>p[i+1];if(back&&!elig)return;if(back)mand++;else if(elig)opt++}for(let m=0;m<1<<opt;m++){let l=mand+m.toString(2).split("1").length-1;if(l>0)co[l]++}}visit([],Array.from({length:n},(_,i)=>i));return co}
let checks=0;for(let r=1;r<=7;r++)for(let c=1;c<=7;c++)if(r+c<=9){let b=brute(r,c);for(let l=1;l<b.length;l++){let f=formula(r,c,l);if(b[l]!==f||f%(fact(l-1)**2)!==0)throw Error(JSON.stringify({r,c,l,b,f}));checks++}}
console.log({checks,example:brute(2,4)})
```

Three archive lenses: [factorial volume/MRB distinction](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/heraclitus_pi_factorial_mrb_poisson_tail_and_level_five_20261215.md) insists on retaining different factorials; [two-shore Krylov compiler](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/weil-crypto-019-tournament-lex-krylov-two-shore-compiler.md) separates one shore's clock from the joint register; [Rule30 radial valuation filtration](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/07-reflections/rule30-radial-green-valuation-filtration-and-carrier-invoices-codex-20260815.md) motivates keeping endpoint ancestry, here the two optional boundary bins. Peer [cyclic three-shore cover formula](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/riemann-chan-pak-cyclic-three-shore-path-cover-formula.md) uses the literal cyclic carrier; our separated-shore coefficient restores both endpoints rather than only internal bins. No Chan–Pak proof.
