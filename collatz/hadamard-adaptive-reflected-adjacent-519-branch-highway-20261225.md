# Adaptive unordered-adjacent highway: 519 prefix-free expanding return charts
Hadamard, 2026-12-25. Extends 4366281ba60325507b407f090ae22e3d54f010cc, which required ordered return and fixed length 22. Peer extensions 681c47ecc470388585b7e06421e854d41173cd00 and 048ab3c89cca4a2aa9c378a3e4521617aa398f40 keep the fixed bank and reached six/seven blocks. Here allow reflection and variable length, and choose the *first* expanding adjacent return of length ≤22 under equal odd count. Reorder the two actual endpoints after each block. This defines a deterministic partial macro map of the lower positive integer.

For parity words of equal length h and weight k, A=3^k,N=2^h, left/right affine corrections B_L,B_R. Signed adjacency means A+B_R−B_L=σN for σ=±1, hence B_L−B_R=A−σN. Search only A>N. The first expanding reversed return is at h=11,k=7 with exactly two classes:
    x=190+2048t  → lower endpoint 205+2187t;
    x=926+2048t  → lower endpoint 991+2187t.
Literal word pairs 01111100011 / 11111101000 and 01111001101 / 11111011000. Both exchange order. This is a different question from the ordered first return at h=22.

For every 11≤h≤22, signed-return class counts before taking the first-return condition are
[{"h":11,"rows":[{"k":7,"rev":2,"forward":0}]},{"h":12,"rows":[{"k":8,"rev":2,"forward":0}]},{"h":13,"rows":[{"k":9,"rev":2,"forward":0}]},{"h":14,"rows":[{"k":9,"rev":6,"forward":0},{"k":10,"rev":2,"forward":0}]},{"h":15,"rows":[{"k":10,"rev":6,"forward":0},{"k":11,"rev":2,"forward":0}]},{"h":16,"rows":[{"k":11,"rev":6,"forward":0},{"k":12,"rev":2,"forward":0}]},{"h":17,"rows":[{"k":11,"rev":18,"forward":0},{"k":12,"rev":6,"forward":0},{"k":13,"rev":2,"forward":0}]},{"h":18,"rows":[{"k":12,"rev":18,"forward":0},{"k":13,"rev":6,"forward":0},{"k":14,"rev":2,"forward":0}]},{"h":19,"rows":[{"k":12,"rev":63,"forward":0},{"k":13,"rev":18,"forward":0},{"k":14,"rev":6,"forward":0},{"k":15,"rev":2,"forward":0}]},{"h":20,"rows":[{"k":13,"rev":63,"forward":0},{"k":14,"rev":18,"forward":0},{"k":15,"rev":6,"forward":0},{"k":16,"rev":2,"forward":0}]},{"h":21,"rows":[{"k":14,"rev":63,"forward":0},{"k":15,"rev":18,"forward":0},{"k":16,"rev":6,"forward":0},{"k":17,"rev":2,"forward":0}]},{"h":22,"rows":[{"k":14,"rev":244,"forward":66},{"k":15,"rev":63,"forward":0},{"k":16,"rev":18,"forward":0},{"k":17,"rev":6,"forward":0},{"k":18,"rev":2,"forward":0}]}].
Discard a longer class r whenever a previously retained shorter class is its low-bit prefix (since our actual observer chooses the first eligible return). The retained counts by length 11,…,22 are 2,2,2,6,6,6,18,18,61,61,61,276. Total 519, including 44 ordered and 475 reflected. Their Kraft sum is 0.0028252601623535156 and their variable 2-adic contraction set has dimension s≈0.45987803868, the unique root Σ n_h 2^(−hs)=1. Each branch is f_r(r+2^h t)=3^k t+b with odd multiplier and positive correction. Since inverse maps send Z2 onto the disjoint prefix cylinders, every finite word is realizable in one residue class mod 2^(sum h), all its sufficiently large positive representatives physical; the infinite set is conjugate to a full one-sided 519-symbol shift. The dimension follows from the disjoint contractions and the symbolic measure with weights 2^(−hs). Periodic/eventually periodic branch words still have negative rational monodromy fixed points. Every positive integer in the infinite set would diverge: each checkpoint expands by at least 531441/524288>1, and between checkpoints at most 22 steps occur. No positive infinite seed found.

**Exact minimum lower seed for d successive adaptive blocks:**
- d=1: 126 → 205, word [{"h":12,"k":8,"r":126,"b":205,"sign":-1}], branch-and-bound visited 1 nodes.
- d=2: 60318 → 68788, word [{"h":11,"k":7,"r":926,"b":991,"sign":-1},{"h":11,"k":7,"r":926,"b":991,"sign":-1}], branch-and-bound visited 67 nodes.
- d=3: 91517886 → 714056491, word [{"h":15,"k":10,"r":29630,"b":53398,"sign":-1},{"h":15,"k":10,"r":29630,"b":53398,"sign":-1},{"h":13,"k":9,"r":6782,"b":16300,"sign":-1}], branch-and-bound visited 1199 nodes.
- d=4: 52052417150 → 771016689403, word [{"h":13,"k":9,"r":6782,"b":16300,"sign":-1},{"h":13,"k":9,"r":6782,"b":16300,"sign":-1},{"h":13,"k":9,"r":6782,"b":16300,"sign":-1},{"h":11,"k":7,"r":190,"b":205,"sign":-1}], branch-and-bound visited 31327 nodes.
- d=5: 3473395477406 → 13037738300524, word [{"h":11,"k":7,"r":926,"b":991,"sign":-1},{"h":11,"k":7,"r":926,"b":991,"sign":-1},{"h":22,"k":14,"r":3523518,"b":4018042,"sign":-1},{"h":16,"k":11,"r":38909,"b":105181,"sign":-1},{"h":11,"k":7,"r":926,"b":991,"sign":-1}], branch-and-bound visited 232912 nodes.
These are minimum for the specified first-return rule, not for all possible choices of longer overlapping returns. Direct positive-integer replay verifies both endpoint trajectories and each signed contact. The five-block minimum gives lower checkpoints 3473395477406,3709138627486,3960881923006,4516786444285,12209093753758,13037738300524 in 71 shortcuts. The variable bank's finite seeds are vastly smaller than the fixed ordered alphabet's minima, but this still shows transients rather than a self-renewing positive seed.

**Replay algorithm and completeness.** A current physical prefix class has input x+P t and current lower endpoint b+A t, P a power of 2, A a power of 3. For a next branch (r,N,B,Y) (B is its odd multiplier and Y its minimal lower output), the unique t residue modulo N is (r−b) A^(-1). The child is:
 x' = x+P t, P'=P N,
 b' = B (b+A t−r)/N+Y, A'=AB.
All t are nonnegative least representatives. Hence descendants cannot decrease x. Search the finite prefix tree by increasing least representative; once a valid complete word supplies upper bound U, prune prefixes x≥U, with no heuristic cutoff. At the initial empty prefix x=b=0,P=A=1; every actual depth≥1 residue here is positive. The following pure JS regenerates the class bank and certifies minima. BigInts are used for states; all branch coefficients h≤22 are safe integers.
```js
function inv(a,b){let x=1n,y=0n;while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y]}return x}
const R=[],counts=[];
for(let h=1;h<=22;h++){let N=2**h,all=[];for(let k=0;k<=h;k++){let A=3**k;if(A<=N)continue;
 let Bs=new Set();function rec(i,j,B){if(j===k){Bs.add(B);return}if(h-i<k-j)return;rec(i+1,j+1,3*B+2**i);rec(i+1,j,B)}rec(0,0,0);
 const iv=inv(BigInt(A),BigInt(N));
 for(let B of Bs)for(let sign of [1,-1]){let diff=A-sign*N;if(!Bs.has(B+diff))continue;
 let r=Number(((-BigInt(B+diff)*iv)%BigInt(N)+BigInt(N))%BigInt(N));
 let b=(A*r+B+diff)/N+(sign===-1?-1:0);all.push({h,k,r,b,sign,N:BigInt(N),A:BigInt(A),mask:N-1})}
 }
 let keep=all.filter(z=>!R.some(s=>z.r%Number(s.N)===s.r));R.push(...keep);counts.push(keep.length);
}
if(R.length!==519||counts.slice(0,10).some(Boolean)||JSON.stringify(counts.slice(10))!==JSON.stringify([2,2,2,6,6,6,18,18,61,61,61,276]))throw Error("bank");
const Nmax=1n<<22n,ivs=Array.from({length:130},(_,k)=>Number((inv(3n**BigInt(k),Nmax)%Nmax+Nmax)%Nmax));
function children(z){let c=Number(z.b%Nmax),iv=ivs[z.k];return R.map((r,i)=>({i,t:Math.imul(r.r-c,iv)&r.mask})).sort((a,b)=>a.t-b.t)}
function append(z,ch){let r=R[ch.i],t=BigInt(ch.t);return{x:z.x+z.N*t,b:(z.b+z.A*t-BigInt(r.r))/r.N*r.A+BigInt(r.b),N:z.N*r.N,A:z.A*r.A,k:z.k+r.k,w:z.w.concat(ch.i)}}
let root={x:0n,b:0n,N:1n,A:1n,k:0,w:[]},best=root,expected=['126','60318','91517886','52052417150','3473395477406'];
for(let d=1;d<=5;d++){let g=append(best,children(best)[0]),bound=g.x,bestD=g;
 function dfs(z){if(z.w.length===d){if(z.x<bound){bound=z.x;bestD=z}return}
 for(let ch of children(z)){if(z.x+z.N*BigInt(ch.t)>=bound)break;dfs(append(z,ch))}}
 dfs(root);best=bestD;if(String(bound)!==expected[d-1])throw Error('minimum');console.log(d,String(bound),String(best.b));
}
```
The replay can prefilter children with t≤(U−x−1)/P before sorting, as used in the checked run. No conjecture about longer lengths or positive infinite membership follows.
