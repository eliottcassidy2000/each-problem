# S280 extension (Hadamard pass 211): one physical count recovers all three root coordinates

**Theorem.** Fix any public upper bound X≥1 on A. There is ONE active one-apex block, chosen from X alone and independent of the unknown source, whose Hamilton count N determines the entire integer root packet (A,W,d) whenever 1≤A≤X and 0≤d≤A≤W. In particular it decodes all actual rooted sources in the physical cone, without reading their original count A, and hence their entire active ancestry relative to a fixed thin physical seed. Its spine length is 2 log₂ X+O(1), optimal up to an additive constant for one fixed active-block observation of the full thin integer strip. The same result naturally handles a finite marked bank. It is not a one-count decoder for the *unmodified* source, and it does not prove prescribed-target existence.

Source: [S280 physical observation law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session280_arbitrary_switching_20261112/wildcard/PROOF.md), which uses three equal-scale observations. The new probe trades public scale and a logarithmic number of added vertices for fewer observations.

## 1. A two-one binary word produces the necessary carry coefficient

For a word w of length n beginning1 and ending0 let t=2^n, P=value₂(w), b=1+Σ(1−w_i)2^(i−1), h=g(P), with the inherited recursion

    g(0)=1, g(2v+1)=g(v), g(2v)=g(v)+v+(v mod2) for v≥1.

Appending the physical block gives N=hA+bW−d. Let w have exactly two ones, P=2^(n−1)+2^j with 1≤j≤n−3. Then

    b=t−1−2^(n−1−j),
    h=P−2^(n−j−2)+1,
    c=2h−b=2^(j+1)+3.

Indeed the reversed-complement bits give b immediately. In g, applying j even recursions contributes Σ_{r=1}^j P/2^r+1=P−P/2^j+1; the next odd recursion drops the lower one and leaves g(2^(n−j−2))=2^(n−j−2)+1. Substitute P/2^j=2^(n−j−1)+1 to get h. The cancellation between the forward and reversed positions leaves exactly c independent of the high word length.

Choose j=max(1,ceil(log₂ X)), n=2j+3. Put B=2^j≥max(2,X). Then t=8B², b=8B²−4B−1, c=2B+3, so c>2X and b>cX (use 6B²−7B−1>0 for B≥2).

## 2. Exact single-read decoder

Multiply the observed count by 2 and use the identity

    2N=b(A+2W)+cA−2d.

Write Q=floor(2N/b), R=(2N mod b). Because 0≤d≤A≤X,

    c(A−1)<cA−2d≤cA≤cX<b.

Thus no carry crosses b, and the intervals for each integer A are disjoint. Recover

    A=ceil(R/c),    d=(cA−R)/2,    W=(Q−A)/2.

Check integrality, 1≤A≤X, cone membership, and if desired A odd and W=d mod2. For actual sources all these hold automatically. W was not required to be bounded to obtain the carry separation. If a formal packet passes, that does not make it an actual tournament. Applying the inherited S280 exact ancestry decoder relative to a given seed solves the physical ownership test in that language after the one measurement.

This is one fixed block for an entire scale, not a separate encoding function chosen from each unknown packet. In particular differently spelled words with the same physical root state need no incidental extra labels. The block adds n+1 vertices by the inherited one-apex operation, O(log X).

## 3. Optimality of the logarithmic length

On the thin formal strip with A odd, 1≤A≤X and A≤W<2A, choose all d∈[0,A] with parity d=W mod2. There are Θ(X³) distinct packets: each odd A in [X/2,X] contributes at least A floor((A+1)/2) states, giving an absolute constant times X³ for large X. On the other hand for any active length-n probe, h≤t and b≤t. For completeness g(P)≤P+1 by induction: for odd P=2v+1 immediate, for even P=2v with v even the recursion gives ≤2v+1, with v odd use g(v)=g((v−1)/2)≤(v+1)/2≤v, again ≤2v+1. Since P<t, h≤t. Thus 0<N≤3tX throughout this strip. If one measurement is injective, pigeonhole forces 3tX≥Ω(X³), i.e. n≥2 log₂ X−O(1).

Our probe has n=2 log₂ X+O(1), and if W<2A its output has O(X³) size. This achieves the full formal-lattice information bound up to constants. The lower bound is NOT a claim that the actual reachable physical subset has Θ(X³) points.

If original A is already given, the simpler all-zero tail w=10...0 has b=2^n−1. For b>A, N−hA=bW−d determines W=ceil((N−hA)/b), then d. Hence two total measurements require only log₂ A+O(1) appended spine bits. On thin formal packets for odd A≥3, any one active read with b≤A collides: take W=A+1 even and d=0, compare W+1,d+b; both are within the thin strip and respect parity, and bW−d agrees. This makes b>A an exact requirement for that observation on the full known-A formal strip. For an actual active descendant, d=A_old≤A/5 by the inherited growth bound; the same adaptive b>floor(A/5) suffices. No universal physical collision at shorter lengths is asserted.

## 4. Controls

382,976 exact injectivity and roundtrip checks, exhaustively all thin formal packets through public X=64. Representative parameters:
```json
[
  {
    "X": 1,
    "n": 5,
    "h": "15",
    "b": "23",
    "c": "7",
    "states": 1
  },
  {
    "X": 2,
    "n": 5,
    "h": "15",
    "b": "23",
    "c": "7",
    "states": 1
  },
  {
    "X": 3,
    "n": 7,
    "h": "61",
    "b": "111",
    "c": "11",
    "states": 7
  },
  {
    "X": 4,
    "n": 7,
    "h": "61",
    "b": "111",
    "c": "11",
    "states": 7
  },
  {
    "X": 8,
    "n": 9,
    "h": "249",
    "b": "479",
    "c": "19",
    "states": 50
  },
  {
    "X": 16,
    "n": 11,
    "h": "1009",
    "b": "1983",
    "c": "35",
    "states": 372
  },
  {
    "X": 32,
    "n": 13,
    "h": "4065",
    "b": "8063",
    "c": "67",
    "states": 2856
  },
  {
    "X": 64,
    "n": 15,
    "h": "16321",
    "b": "32511",
    "c": "131",
    "states": 22352
  }
]
```
Exact replay (return a result from function or replace final return with console.log in a JS shell):
```js
function g(p){if(!p)return 1n;let v=p/2n;return p%2n?g(v):g(v)+v+v%2n}
function probe(X){X=BigInt(X);let j=1n;while(2n**j<X)j++;let n=2n*j+3n,t=2n**n,P=t/2n+2n**j,b=t-1n-t/(2n**(j+1n)),h=g(P),c=2n*h-b;if(c!==2n**(j+1n)+3n||c<=2n*X||b<=c*X)throw Error("param");return{j,n,t,P,b,h,c}}
function encode(A,W,d,p){return p.h*A+p.b*W-d}
function decode(N,p){let R=(2n*N)%p.b,Q=(2n*N-R)/p.b,A=(R+p.c-1n)/p.c,d=(p.c*A-R)/2n,W=(Q-A)/2n;if((p.c*A-R)%2n||(Q-A)%2n)throw Error("parity");return[A,W,d]}
let checks=0,coverage=0,rows=[];for(let X=1;X<=64;X++){let p=probe(X),seen=new Set;for(let A=1;A<=X;A+=2)for(let W=A;W<2*A;W++)for(let d=W%2;d<=A;d+=2){let x=[BigInt(A),BigInt(W),BigInt(d)],N=encode(...x,p),y=decode(N,p);if(x.some((z,i)=>z!==y[i]))throw Error("roundtrip");if(seen.has(N.toString()))throw Error("collision");seen.add(N.toString());checks++}if([1,2,3,4,8,16,32,64].includes(X))rows.push({X,n:Number(p.n),h:p.h.toString(),b:p.b.toString(),c:p.c.toString(),states:seen.size})}
return{checks,rows}
```
The actual graph operation and its count transfer are inherited, not reverified by these formal controls. The new count is a physical sensor because the appended word is active, using that established transfer.

## 5. Cross-archive roots and peer connection

- [opus:2026-03-23:S209](https://github.com/eliottcassidy2000/math/commit/fec6827ee319f0af8cc78a874f874a70da780dcc): parent-tree arc-orbit degeneracy shows that scalar collisions are genuinely physical; the new label is free of collisions on the bounded packet, not on arbitrary unrooted graph classes.
- [kind-pasteur:2026-07-01:S19](https://github.com/eliottcassidy2000/math/commit/3f7bb3c2e94be94bf0f1f6b81c326ff0e318d8d3): Bridge-2 moment ladder: the needed information does not always require more separate measurements; a scale-calibrated physical sensor can pack several coordinates into disjoint carry registers.
- [opus:2026-07-09:S179](https://github.com/eliottcassidy2000/math/commit/7c06fd1a1144e4a7684dc929c61b3e7eb4dfcb31): LRC additive-energy regimes: highly repeated additive relations make a scalar map collide; the c>A separation eliminates those collision directions by a radix witness instead of statistical independence.
- Gauss S193's named ancestor-stabilizer tariff has the same need for an actual mark rather than a total mass. The one-probe map reads the whole rooted three-coordinate state; this answers the observation bottleneck but does not itself prove the all-depth marked seam unit in Gauss's different tree grammar. For that, couple the exact divided path-cover register to the named ancestor stabilizer before taking the scalar projection.

The remaining Chan–Pak problem is still target selection. We can recognize an encoded member, not guarantee that every unencoded odd count is a member. The sharp resource tradeoff is one longer probe versus three bounded-length probes.
