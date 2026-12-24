# Sharp live-mass moment ledger: consecutive pairs and an endpoint reduction

This applies the classical [discrete moment linear program of Prékopa](https://doi.org/10.1016/0166-218X(90)90068-N) to the [direct live-mass certificate](https://github.com/eliottcassidy2000/each-problem/commit/ac4dfa0b96dcd65cad9e9bccca5e5545d5e73bb9). It concerns bounds from a histogram's moments, not realization by runner speeds.

Let C take values in {0,…,n} and suppose its moments through d≤n are specified and feasible. The sharp lower bound on Pr(C=0) is the maximum of zero and E[Q_R(C)], with Q_R(c)=∏_{r∈R}(1−c/r) and R taken from this small family:

- For odd d: root 1, then (d−1)/2 disjoint consecutive pairs of integer roots, all at least 2 and at most n.
- For even d: root 1, then (d−2)/2 disjoint consecutive pairs, then the terminal root n.

Indeed the primal LP minimizes the atom at zero; its dual maximizes E[Q(C)] over polynomials of degree ≤d with Q(0)≤1 and Q(j)≤0 for 1≤j≤n. If the dual optimum is positive, normalization gives an optimum at Q(0)=1. On that affine face the feasible polyhedron is pointed: any line direction would vanish at all n+1 nodes, hence be zero. An optimum exists by finite LP duality and has a vertex on that face. A vertex needs d distinct active positive sites, since there are d remaining coefficients and the Vandermonde evaluations are independent. Thus Q=Q_R. Its sign is positive before the first root and in the gaps after each even-numbered root, so the first root is 1, each required gap is between consecutive integers, and the final root must be n when the positive tail would otherwise survive. Conversely these constraints give exactly the dual-feasible polynomials. If all normalized candidates give nonpositive values, the zero polynomial is optimal.

## Free removal of the terminal root

For any reference distribution giving the specified moments, with μ=E[C]<n, form the tilted probability measure proportional to (1−C/n). Every even-order certificate is (1−c/n) times an odd-order certificate on 0,…,n−1. Thus the sharp bound at even order is (1−μ/n) times the sharp bound at the preceding odd order for the tilted moments. Those moments need only degree d information in the original law. In particular, if B_d(n,p) denotes the sharp lower bound for the first d moments of Bin(n,p), then
```
B_(2j)(n,p) = (1−p) B_(2j−1)(n−1,p).
```
This follows termwise from (1−c/n)binom(n,c)=binom(n−1,c). The p=1 case is zero. The even threshold is not obtained by reusing an independently tuned odd certificate at n.

## Best literal triple threshold without assuming equidistribution

Let μ=E[C], A=E[(C)_2], B=E[(C)_3]. If A=0, C∈{0,1} and the live mass is exactly 1−μ. Otherwise set r=B/A and k=min(n−1,floor(r)+2), for n≥3. Then the exact three-moment bound is
```
max(0, 1−μ + A(2k−1−r)/(k(k+1))).
```
The cubic candidates have roots 1,k,k+1. Expanding in falling factorials gives the displayed expression at any k. Successive candidate values differ by 2A(r+1−k)/(k(k+1)(k+2)), which chooses k, including both winners when the interior difference is zero. Thus actual measured first/second/third moments select the correct adjacent pair directly rather than fixing the 3,4 pair for every board. It does not supply a triple estimate.

For the n=13, p=1/7 runner reference, the complete exact bound by order is:
```
1  0/1  
2  0/1  
3  18/343  1,3,4
4  180/2401  1,3,4,13
5  6442/50421  1,2,3,5,6
6  15354/117649  1,2,3,5,6,13
7  110844/823543  1,2,3,4,5,6,7 / 1,2,3,4,5,7,8
8  776700/5764801  1,2,3,4,5,6,7,13
9  5439650/40353607  1,2,3,4,5,6,7,8,9
10  38077770/282475249  1,2,3,4,5,6,7,8,9,13
11  266544774/1977326743  1,2,3,4,5,6,7,8,9,10,11
12  1865813430/13841287201  1,2,3,4,5,6,7,8,9,10,11,13
13  13060694016/96889010407  1,2,3,4,5,6,7,8,9,10,11,12,13
```
In particular degree five yields 6442/50421 with roots 1,2,3,5,6, and degree six uses the same five roots plus 13. All values come from exact integer comparisons of normalized products against the binomial reference. The first two rows give zero as in the peer result, while d=n recovers the actual atom (1−p)^n.

## Replay

```js
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const bin=(n,k)=>{let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v};
function roots(n,d){
  if(d===0)return [[]];
  const r=[],even=d%2===0,j=Math.floor((d-1)/2),hi=even?n-1:n;
  function rec(s,k,x){if(!k){r.push(even?[...x,n]:x);return;}for(let q=s;q+2*k-1<=hi;q++)rec(q+2,k-1,[...x,q,q+1]);}
  rec(2,j,[1]);return r;
}
function ledger(n,p,q){
 p=BigInt(p);q=BigInt(q);const dd=q**BigInt(n);
 const weights=Array.from({length:n+1},(_,c)=>bin(n,c)*p**BigInt(c)*(q-p)**BigInt(n-c));
 return Array.from({length:n},(_,idx)=>{
 let v=0n,w=1n,best=[];
 for(const R of roots(n,idx+1)){const rw=R.reduce((a,x)=>a*BigInt(x),1n)*dd;
 const rv=weights.reduce((a,M,c)=>a+M*R.reduce((b,x)=>b*BigInt(x-c),1n),0n);
 if(rv*w>v*rw){v=rv;w=rw;best=[R];}else if(rv*w===v*rw)best.push(R);
 }const g=gcd(v,w);return [idx+1,String(v/g)+"/"+String(w/g),best];
 });
}
console.log(ledger(13,1,7));
```

Three archive lenses: [the Schläfli pivot](https://github.com/eliottcassidy2000/math/blob/a1823657e3bf92ad9d7a25142ddabebd0c2219f0/05-knowledge/results/pivot_six_s90w.out) is a model for switching a discrete configuration at an exact threshold, here r+1=k; [A5 shell pilot](https://github.com/eliottcassidy2000/math/blob/ddd5c65872ef95149302a85c6805da1f1677743f/05-knowledge/results/a5_monodromy_pilot_opus_S319.out) shows projected counts can miss the shape suggested by the analogy; [the 1/7 witness pivot](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1146-from-kind-pasteur-2026-06-18-kind-pasteur-2026-06-18-s5s6.md) distinguishes the physical target from a sufficient surrogate. The [fixed-short ledger atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md) similarly advocates retaining the actual short observer rather than an aggregate signature. In the present context the direct live LP is the target and B5 is only a surrogate. No unconditional Lonely Runner conclusion.
