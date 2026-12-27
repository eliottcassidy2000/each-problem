# Self-converse top core parity for H=3^a 5^b

2026-12-27, transfer 432. [S224 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session224_first_occurrence_20261107/README.md) treats MINIMUM order birth. Here we compute the opposite end of the finite size spectrum: reduced tournaments, meaning no singleton strong components. Such a tournament is the essential directed-triangle core. Adding singleton SCCs is not counted as a new reduced core.

Let a,b>=0, a+b>0, h=3^a5^b, L=3a+4b. Write B(n,k)=binomial(n,k), zero outside 0<=k<=n. **Theorem.**
- Maximum reduced order is L, with B(a+b,a) ordinary classes.
- If a,b are not both odd, maximum self-converse reduced order is L, with B(floor((a+b)/2),floor(a/2)) self-converse classes.
- If a,b are both odd, maximum self-converse reduced order is L-2, with 2*B((a+b-2)/2,(a-1)/2) self-converse classes. In particular the top two ordinary layers contain no self-converse class.
- For a,b both even, put A=a/2,B0=b/2. The self-converse count at L-1 is exactly 2*B(A+B0-1,A-1)+B(A+B0-1,A).
- If exactly one exponent is odd the L-1 layer has no self-converse class.

## Proof

Use [Busch's published sharp strong bound](https://doi.org/10.37236/1141): a nontrivial strong tournament S with H(S)=h' has order s<=1+3 log_5 h'. See also [the archived precise statement](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/session203/sharp-width-eight/dependencies/BUSCH_CORE_BOUND.md). For h'=3^c5^d define the deficit Delta=3c+4d-s. Then
```
Delta >= (3-3log_5(3))*c+d-1.
```
The coefficient is >.9, because 3^10<5^7. For c+d>=3 this gives Delta>=2 (integer). For c+d>=4 it gives Delta>=3. If c+d=2, Delta>=1: for (2,0) use 2*.9-1>0, similarly (1,1) and (0,2). For pure first powers the unique strong triangle and unique strong tournament on four vertices give deficit0. A nontrivial SCC has H>=3, and no smaller-order SCC can have H=5, so these are the only deficit-zero types. Thus the maximum L and ordinary count follow by ordered SCC decomposition; all orderings of a triangles and b four-site atoms are distinct classes.

Converse reverses the SCC word and converses each component. In a self-converse word every paired component contributes even exponents and even deficit. Only the center, either empty or one self-converse strong component, can change parity. At deficit0 this gives precisely the stated palindrome count when at most one exponent is odd.

The only possible deficit-one strong components have c+d=2. Their required (order,H) are (5,9), (6,15), (7,25). The exact self-converse strong counts are 2,0,1 respectively (replay below). Consequently with both a,b odd the center must have both odd exponent counts, at least one each. Deficit one is impossible, and any larger such center has total exponent at least four and deficit at least3. The two (5,15) self-converse types have deficit2, and these are the only possible centers for equality. All exterior paired components must have deficit0. There are exactly the displayed number of palindromes, choosing one of two centers and arranging the first half.

At deficit1 there is only one nonzero component deficit and it must be at the center. If exactly one exponent odd no c+d=2 center has the required parity. If both even, the two H9 centers consume two 3-exponents and the one H25 center consumes two 5-exponents. This yields the claimed coefficient. The empty-center case cannot contribute at deficit1 because all paired deficits are even.

## Exact small self-converse census

Every self-converse tournament has an anti-involution: its automorphism group has odd order since a nonidentity involution would exchange the endpoints of some arc, and for any anti-automorphism alpha, alpha^2 is an automorphism of odd order m, so alpha^m is an anti-involution. Each anti-involution has at most one fixed vertex (otherwise it would reverse the fixed arc). They are all conjugate by automorphisms: if tau,sigma are two, g=tau sigma has odd order and tau g tau=g^-1. Solve 2k=-1 mod ord(g), giving g^k tau g^-k=sigma. Consequently we may fix the reversal involution i↦n-1-i and quotient only by its centralizer, without losing or duplicating ordinary classes. The finite calculation enumerates all pair-orbits, then literal Hamilton subset DP, reachability, and the centralizer orbits. No assumption of rigidity.

```
 n,H : encodings / strong matching / class codes
 3,3 : 4 / 2 / 2
 4,5 : 16 / 8 / 4
 5,9 : 64 / 16 / 100,8
 5,15: 64 / 16 / 76,40
 6,15: 512 / 0 / --
 7,25: 4096 / 48 / 28936
```

JS replay:
```js
function perm(a){if(!a.length)return [[]];let out=[];for(let i=0;i<a.length;i++)for(let b of perm(a.slice(0,i).concat(a.slice(i+1))))out.push([a[i],...b]);return out}
function scan(n,h){
 let tau=Array.from({length:n},(_,i)=>n-1-i),pairs=[],seen=new Set,key=(i,j)=>i*n+j;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=Math.min(tau[i],tau[j]),b=Math.max(tau[i],tau[j]);if(!seen.has(key(i,j))){seen.add(key(i,j));seen.add(key(a,b));pairs.push([i,j])}}
 let pms=perm([...Array(n).keys()]).filter(p=>p.every((j,i)=>p[tau[i]]===tau[j]));
 let classes=new Set(),raw=0;
 for(let mask=0;mask<1<<pairs.length;mask++){
  let A=new Uint8Array(n);
  for(let k=0;k<pairs.length;k++){let [i,j]=pairs[k];if(mask>>k&1)[i,j]=[j,i];A[i]|=1<<j;A[tau[j]]|=1<<tau[i]}
  let dp=new Int32Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
  for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(dp[s*n+i])for(let b=A[i]&~s;b;b&=b-1){let k=b&-b,j=31-Math.clz32(k);dp[(s|k)*n+j]+=dp[s*n+i]}
  let H=0;for(let i=0;i<n;i++)H+=dp[((1<<n)-1)*n+i];if(H!==h)continue;
  let strong=true;for(let i=0;i<n;i++){let s=1<<i;for(let k=0;k<n;k++)for(let j=0;j<n;j++)if(s>>j&1)s|=A[j];if(s!==(1<<n)-1)strong=false}if(!strong)continue;
  raw++;let best=Infinity;for(let p of pms){let m=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if(A[p[i]]>>p[j]&1)m+=2**k;best=Math.min(m,best)}classes.add(best)
 }
 return{n,h,encodings:1<<pairs.length,raw,classes:[...classes]};
}
for(let [n,h,e] of [[3,3,1],[4,5,1],[5,9,2],[5,15,2],[6,15,0],[7,25,1]]){let a=scan(n,h);if(a.classes.length!==e)throw Error(JSON.stringify(a));console.log(a)}
```

Three archive mechanisms: [palindromic Pell scalar closures](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/riemann_chan_pak_palindromic_pell_scalar_counts_20261210.md) constrain inert factors by a norm, whereas here exponent parity follows from mirrored literal SCCs; [fixed-center mod-four selector](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/tournament-odd-self-converse-center-linear-mod4-selector.md) uses a different center (a fixed vertex within a strong board); [weighted facet deficit](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-2298-weighted-rank-five-facet-deficit-and-scalar-rank-six-harvest.md) motivates separating one-unit and two-unit costs. Peer [pure-five rigidity](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/lagrange-pure-five-hamilton-heights-rigidity.md) marks actual modules. Here palindrome symmetry does not force a single strong center for ordinary words, and maximal order is not first birth. No universal odd Hamilton-count realizability follows.
