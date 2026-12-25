# Exact first-winding Hamilton-path law for the carousel

Littlewood pass 463/5413, index199. [Opus S58](https://github.com/eliottcassidy2000/math/commit/f7388046b0ece8dde837db7b8597a377948e14f4) found the order-19 interval/Paley crossover and proposed a composition explanation. The source's initial sum-zero condition applies to cycles, not open paths, and is corrected later in its script. Here an entire open-path displacement sector is counted without subset DP. This is not a proof of the global Hamilton maximum or of the spectral local-max assertion.

## 1. Lifted binary words

Let n=2m+1, m>=2, interval steps {1,...,m}. Fix the start vertex at 0. Lift each path to the increasing integer partial sums of its positive steps. The no-wrap sector has exactly one Hamilton path (the increasing list). The first-wrap sector ends at L=n+r, 1<=r<=2m (r=0 would revisit start). Every residue must occur once, so use 0 and n+r, assign each 1<=i<r either i (bit 0) or n+i (bit 1), and use all residues r+1,...,2m in layer 0. Sorted lifts uniquely specify the path; it is legal iff every adjacent gap is <=m. Thus this is a genuine binary-word bijection, not a count of all unrestricted compositions.

For r<2m, write the r-bit word for positions 1,...,r, with final bit 1. The fixed lower-sheet tail begins at r+1 and ends at 2m. The bridge between sheets has length 1 plus the position of the first 1. Consequently the exact conditions are:
* initial zero run (within the r-bit word) has length at most m-2;
* each run of ones has length at most m-1, including the terminal run;
* every internal zero run has length at most m-1.

For r<m every word is legal. For r=m exactly the all-one word and the initial m-1 zero word fail. For m<r<2m use inclusion-exclusion: the initial-zero failure has 2^(r-m) words; a run of m ones has (r-m+3)2^(r-m-2) words (count by the unique maximal long-run start, allowing a start or end contact); an internal run of m zeros has (r-m-1)2^(r-m-2) words. Because r<2m none can coexist except initial-zero and ones failures at r=2m-1, uniquely the word 0^(m-1)1^m. This gives the first three cases below.

At r=2m no forced lower tail remains. Let a be the initial zeros and b>=1 terminal ones. The actual inter-sheet seam condition is a+b<=m-2. For s=a+b, there are s ways to choose a,b; the middle word of length J=2m-s starts with 1 and ends with 0. Both kinds of long run must be excluded. Since J<2m, at most one long run occurs. A run of m ones has 2^(J-m-1)+(J-m-2)2^(J-m-3) possible words (either initial or uniquely preceded by zero); by symmetry the zero count is identical. Thus the answer is Σ_(s=1)^(m−2) s[2^(2m-s-2)−(m-s+2)2^(m-s-2)]. Evaluating the finite geometric sums gives the fourth case.

## 2. Closed form (paths from one fixed start)

```
F_m(r) =
  2^(r-1)                                                1<=r<m
  2^(m-1)-2                                              r=m
  2^(r-1)-(r-m+3)2^(r-m-1)+[r=2m-1]                     m<r<2m
  2^(2m-1)-(3m-1)2^(m-1)+2m-2                            r=2m.
Σ_r F_m(r) = 2^(2m) - m 2^(m+1) + 2m - 2.
```

At n=19 the exact first-wrap count is 252,944 from each given start, at 23 it is 4,149,268. Multiply by n for all starts. The ratio to the *unrestricted binary lift bank* 2^(2m)-1 tends to 1, with failure O(m 2^(-m)). Thus conditional on this sector the endpoint deficit j=2m-r converges in total variation to the geometric law Pr(j)=2^(-j-1); the truncated unrestricted geometric distribution has exactly the baseline weights 2^(r-1), and conditioning away the rejected words costs at most their normalized mass. This is not the endpoint law of all carousel Hamilton paths: large winding sectors dominate and the displacement coordinate is sensitive to the chosen cyclic step chart.

## 3. Exact centered-reflection count

Normalize the reflected-and-reversed path to start again at 0: the map sends lifted positions x to L-x, in reverse order. For a fixed path n odd requires an integer middle lift L/2, hence r odd. Then positions i and r-i for 1<=i<r must occupy opposite sheets (all positions >r are already mapped to each other on layer 0). This gives 2^((r-1)/2) anti-palindromic assignments.

For r<2m the failure conditions from section 1 are symmetric: when there is a run of m ones, the reflected zero run including the starting zero is also of length m. The combined length is >=2m, so the only possibility is r=2m-1 and the word 0^(m-1)1^m; the same reasoning covers an internal zero run and excess initial zeros. Therefore the number of reflected-fixed paths in the first-wrap sector with endpoint r is
```
R_m(r)=0 if r even; otherwise 2^((r-1)/2)-[r=2m-1].
Σ_r R_m(r)=2^m-2.
```
After quotienting translations (fixing start) and reflected reversal, the number of first-wrap orbit representatives is exactly (ΣF+ΣR)/2. This supplements the [old affine reflection Burnside law](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/01-canon/theorems/THM-4747-hamiltonian-cycles-under-automorphisms-fermat-wilson-congruences-for-circulant-and-paley-tournaments.md) with a closed displacement-resolved fixed count. No quotient by other automorphisms is implied.

## Exact verification

170 endpoint/count checks: enumerate all sheet assignments for n=5 through 23, and independent DFS of no-wrap/one-wrap Hamilton paths through n=13. Then 154 endpoint checks for anti-palindromic assignments through n=25. All exact; the closed formulas are proved above.
```js
function F(m,r){if(r<m)return 2**(r-1);if(r===m)return 2**(m-1)-2;if(r<2*m)return 2**(r-1)-(r-m+3)*2**(r-m-1)+(r===2*m-1?1:0);return 2**(2*m-1)-(3*m-1)*2**(m-1)+2*m-2;}
let checks=0,out=[];for(let m=2;m<=11;m++){let n=2*m+1,h=[];for(let r=1;r<n;r++){let count=0;for(let mask=0;mask<(1<<(r-1));mask++){let pos=[0,n+r];for(let x=1;x<r;x++)pos.push(x+(mask>>(x-1)&1)*n);for(let x=r+1;x<n;x++)pos.push(x);pos.sort((a,b)=>a-b);if(pos.every((x,i)=>!i||x-pos[i-1]<=m))count++}if(count!==F(m,r))throw Error([m,r,count,F(m,r)]);h.push(count);checks++}let sum=h.reduce((a,b)=>a+b,0);if(sum!==2**(2*m)-m*2**(m+1)+2*m-2)throw Error("sum");out.push({n,sum,byEndpoint:h});}
let dfs=[];for(let m=2;m<=6;m++){let n=2*m+1,h=Array(n).fill(0),c=0;function go(v,M,L,k){if(k===n){c++;if(L>=n&&L<2*n)h[v]++;return}for(let a=1;a<=m;a++){let w=(v+a)%n;if((M>>w&1)||L+a>=2*n)continue;go(w,M|1<<w,L+a,k+1)}}go(0,1,0,1);for(let r=1;r<n;r++){if(h[r]!==F(m,r))throw Error([n,h]);checks++;}dfs.push([n,c])}
return {checks,out,dfs};
```
```js
let checks=0,data=[];for(let m=2;m<=12;m++){let n=2*m+1,counts=[];for(let d=1;d<n;d++){let c=0;if(d%2){let l=(d-1)/2;for(let mask=0;mask<2**l;mask++){let p=[0,n+d];for(let i=1;i<=l;i++){let b=mask>>(i-1)&1;p.push(i+n*b,d-i+n*(1-b));}for(let i=d+1;i<n;i++)p.push(i);p.sort((a,b)=>a-b);if(p.every((x,i)=>!i||x-p[i-1]<=m))c++;}}let f=d%2?2**((d-1)/2)-Number(d===2*m-1):0;if(c!==f)throw Error([m,d,c,f]);checks++;counts.push(c)}let s=counts.reduce((a,b)=>a+b,0);if(s!==2**m-2)throw Error("sum");data.push([n,s])}return {checks,data};
```

## Connections

* [Staircase tiling inverse](https://github.com/eliottcassidy2000/math/blob/47bd39e5a006ca4797a6a2050505c6dce765c1c8/01-canon/theorems/THM-781-hamiltonian-path-inverse-metagraph-fibre.md): fixing a path produces tile bits; here fixing the cyclic chart instead makes permissible paths exact lift bits.
* [Torus lift winding coordinate](https://github.com/eliottcassidy2000/math/blob/47bd39e5a006ca4797a6a2050505c6dce765c1c8/05-knowledge/results/torus_voltage_and_halfplane_forcing_20261020/geometric_forcing_bridges.md): raw endpoint residues do not decide actual lift displacements.
* [Finite clocks and primary projection loss](https://github.com/eliottcassidy2000/math/blob/47bd39e5a006ca4797a6a2050505c6dce765c1c8/05-knowledge/results/coloring_clock_session_20261020/README.md): binary coding is useful only when the correct hidden coordinate and boundary are kept.
* [Peer multi-sheet winding-cycle rule](https://github.com/eliottcassidy2000/each-problem/commit/c96153f29f21ae76862cb1d6166282efdc38ce0c): closed cycle sheets obey a twisted seam; the open endpoint has a distinct last/first-lift seam, producing the discontinuity at r=2m. The two-wrap open sector would have ternary choices and a similar but nonbinary boundary.
