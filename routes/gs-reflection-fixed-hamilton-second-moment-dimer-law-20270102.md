# Reflection-fixed Hamilton charts: exact second moment and the dimer tariff

Transfer 1015; [kind-pasteur S78 source](https://github.com/eliottcassidy2000/math/commit/6452ad8b92171158d8a769947d59168aabb8f42a) actual code and broadcast. AI-assisted proof and exact replay. The archive incorrectly computes automorphism sizes by dividing n! by the number of *spine charts* in a class (that number need not divide n!, e.g. 9 charts at n=5), and its tau-isomorphic test is tautological because applying a vertex permutation always gives an isomorphic board. The actual self-converse test and chart counts are different.

## Correct class identity

A self-converse tournament has an index-two extension of its automorphism group A by reversing permutations. A has odd order: a nontrivial involutive automorphism would swap two vertices and reverse their mutual arc, impossible, so Cauchy's theorem excludes even order. All reversing involutions are Sylow-2 subgroups' generators, conjugate by A (an anti-automorphism conjugator can be multiplied by the involution). Each has at most one fixed vertex and hence m=floor(n/2) interchanged pairs. Fix one such reversal R. Let F_R(T) count directed Hamilton paths equal to their R-image followed by reversal. A GS chart is an A-orbit of Hamilton paths invariant under some reversing involution; the involution is unique for each named symmetric path. A acts freely on ordered Hamilton paths. Thus the original archived GS count is exactly
GS(T)=F_R(T)/|C_A(R)|.
The oddness of Hamilton path count, paired by reversal R, gives odd F_R and guarantees a GS chart. This is distinct from the total size of the anti-automorphism coset |A|. The [earlier reflection-chart existence proof](https://github.com/eliottcassidy2000/each-problem/commit/51bdab57ae5dbec1cbd21b3edd209702de263109) supplies a related all-order existence statement; the new probabilistic theorem below concerns a fixed named R, not the uniform distribution on isomorphism classes.

## Main theorem
Choose a uniformly random labeled tournament on n=2m or 2m+1, conditioned on fixed reflection R reversing every arc, but *do not pin the descending spine*. Each arc orbit is a fair independent bit. Write F=F_R(T). For either parity,
E F=m!,
and exactly
```
E F²/(m!)² = 1 + sum_{r=1}^{floor(m/2)} (m-2r)!/m! *
  sum_{c=1}^r [2^c / 4^r * binom(r-1,c-1) * binom(m-2r+1,c)].
```
In particular relative variance is 1/(2m)+O(m^-2); the entire distribution's first two moments coincide at consecutive orders 2m,2m+1. This is an exact weighted matching law rather than an independent-arc approximation for physical paths.

## Proof
A candidate symmetric path orders the m reflection pairs and chooses one member of each for its first half. The other half is forced and the middle vertex, if present, is fixed. There are m!2^m candidates, each requiring precisely m distinct fair arc-orbit bits (m−1 edges in the first half and one central port). Thus E F=m!.

For the normalized second moment fix one candidate P by relabeling the pairs and swapping their signs. Choose a uniform second candidate Q, with underlying uniform permutation and independent sign agreement t_i in {−1,+1} on each pair i. For each underlying adjacent pair in P that is also adjacent in Q, the joint probability factor relative to independent path constraints is
1 + sigma*(t_i+t_j)/2,
where sigma=+1 if Q traverses the pair in P's order and −1 otherwise. Indeed with both signs agreeing the shared orbit has identical constraint when order agrees and opposite when order reverses; both signs disagree reverses these cases; mixed signs are different arc orbits and the factor is 1. Other constraints are independent. If the terminal pair agrees, a further factor 1+t_last occurs (for even n the middle edge and odd n the middle-vertex pair both give this factor). Otherwise its constraint is independent. The normalized second moment is the average of this product.

Expand and average the independent t_i signs. Every selected linear term must be paired at exactly one common vertex. Since the edge register is a path, a surviving selection is exactly a matching of dimers on the m constraint sites E1,...,E_(m−1),terminal. Two adjacent ordinary edge sites give weight sigma_i sigma_(i+1)/4=1/4 whenever both are common: their Q traversal has constant orientation along the common run. A final dimer pairing an edge with terminal gives weight 1/2, with positive sign because both paths end at that same pair. No other monomials survive. This is the matching register, not a count of isolated common arcs.

For a matching of r dimers in c contiguous clusters of dimers (touching without an unused site), suppose it does not use the terminal. To make every selected edge common, Q must keep each of the c specified intervals as a contiguous block, in either orientation. The probability is 2^c (m−2r)!/m!. The matching contributes 4^-r times this probability. If the terminal belongs to a dimer, the last cluster has one fewer edge and must be last in Q in the forward orientation. The probability is 2^(c−1)(m−2r)!/m!, but the weight is doubled to 2·4^-r, exactly canceling the loss. Thus the same contribution applies independently of the terminal type. Count the matchings: compose r dimers into c positive clusters in binom(r−1,c−1) ways, and distribute the m−2r unused monomers keeping at least one between successive clusters in binom(m−2r+1,c) ways. Summing proves the formula.

For r=1 the term is 1/(2m) for m≥2. For r≥2 bound 2^c≤2^r and count all r-dimer matchings by binom(m−r,r). The resulting term is ≤2^-r (m−r)!/(r!m!)≤1/(r!m^r), using r≤m/2. Therefore the remaining sum is O(m^-2). In fact concentration in relative probability follows from Chebyshev, with no normal-limit claim.

The shared terminal compensation resembles the peer's joint passenger erosion: after merging actual common support, adjacent survivor costs replace independent tooth penalties. Other lenses: [GS product and grounded covariance](https://github.com/eliottcassidy2000/each-problem/commit/b63ad9b10c81ffb66e5f24294090fa6654ca2468), [conditional support degree Walsh decoder](https://github.com/eliottcassidy2000/each-problem/commit/18cdb16aaf2b2dc9edec61c8e8c5280ad9fb5e63), [geodesic palindrome chart law](https://github.com/eliottcassidy2000/each-problem/commit/c9ca9c60f78e59776e73ec0210ab4fc9d3c62d7d). No theorem about Hamilton-extremal tournaments, uniform isomorphism classes, or Chan–Pak follows.

## Exact replay
All 70,230 reflection-constrained boards across n=2..8, counting F directly from the signed candidate paths. The exact normalized second moment for m1..4 is 1,5/4,7/6,217/192. In particular the same result at each tested pair of parities. 
```js
function perm(a){return a.length?a.flatMap((v,i)=>perm(a.slice(0,i).concat(a.slice(i+1))).map(p=>[v,...p])):[[]]}
function fact(n){let z=1;for(let i=2;i<=n;i++)z*=i;return z}
function choose(n,k){if(k<0||k>n)return 0;return fact(n)/fact(k)/fact(n-k)}
for(let n=2;n<=8;n++){
 let m=n>>1,idx=Array.from({length:n},()=>Array(n).fill(-1)),M=0,R=i=>n-1-i;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  if(idx[i][j]>=0)continue;idx[i][j]=idx[R(j)][R(i)]=M++;
 }
 let masks=[];
 for(let P of perm([...Array(m).keys()]))for(let s=0;s<1<<m;s++){
  let A=P.map(i=>s>>i&1?R(i):i),B=A.concat(n%2?[m]:[],A.slice().reverse().map(R)),one=0,zero=0;
  for(let i=0;i<m;i++){let u=B[i],v=B[i+1],j=idx[Math.min(u,v)][Math.max(u,v)];if(u<v)one|=1<<j;else zero|=1<<j}
  masks.push([one,zero]);
 }
 let S=0,S2=0;
 for(let b=0;b<1<<M;b++){
  let F=0;for(let [a,c]of masks)if((b&a)===a&&(b&c)===0)F++;
  S+=F;S2+=F*F;
 }
 let E=fact(m),h=m>>1,den=E*4**h,num=den;
 for(let r=1;r<=h;r++)for(let c=1;c<=r;c++)
  num+=2**c*4**(h-r)*fact(m-2*r)*choose(r-1,c-1)*choose(m-2*r+1,c);
 if(S!==(1<<M)*E||S2*den!==(1<<M)*E**2*num)throw Error("moments");
 console.log(n,1<<M,S,S2,num,den);
}
```
