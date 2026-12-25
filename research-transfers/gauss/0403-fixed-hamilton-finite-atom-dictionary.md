# Transfer 403 — Finite SCC kernel for fixed Hamilton values, exact small atom dictionary

Source [KPS S28](https://github.com/eliottcassidy2000/math/commit/94a1b0fbcb91b5114ed64ca132f398ed387826ac). The archive was then searching randomly for H=21. Prior work proved that gap; here the finite-kernel argument gives an explicit complete atom dictionary for every H<=43, and a quadratic size cutoff for arbitrary H. The count uses actual cycles with multiplicities (not just feasible vertex sets).

## General finite bound
Every strong tournament is vertex-pancyclic by [Moon, On subtournaments of a tournament, 1966, Theorem 1](https://doi.org/10.4153/CMB-1966-038-7). In particular every strong tournament has a nested chain of induced strong tournaments of sizes 3,4,...,n: choose a cycle on one fewer vertex recursively. At the growth from i-1 to i, the added vertex belongs to a directed cycle of every odd length 3,5,...<=i inside that card. These cycles are new and distinct. For each fixed odd l we get at least n-l+1 cycles. Weighted odd-cycle packing therefore gives
  H(T) >= 1+2 sum_{odd l>=3} (n-l+1) = 1+2 floor((n-1)^2/4).
In particular a strong atom of Hamilton count h must have order strictly less than 1+sqrt(2(h+1)). The same argument gives the sharper incremental inequality
  H(T_i)-H(T_(i-1)) >= 2 floor((i-1)/2),
since the surviving packs are retained and each new odd cycle alone contributes 2.

Every tournament decomposes uniquely as the ordinal chain of its SCCs, and its H is exactly their product because a Hamilton path visits SCCs in that order. Each nontrivial SCC has H>=3. Thus for fixed h there are at most floor(log_3 h) nontrivial SCCs, each of bounded size O(sqrt(h)); all unbounded size resides only in singleton padding. This is an *effective finite* algorithm for all small missing Hamilton counts, not the conjectured unrestricted attainable-value classification.

## Exact atom dictionary through H=43
Exact canonical enumeration of order 8 (6880 classes) gives minimum strong H=45. Every larger strong tournament contains an induced strong 8-card, and H is monotone by the cycle-pack identity. Thus no strong atom with H<=43 exists above 7. The corresponding exact counts of nonisomorphic strong atoms are below, by physical order (omitted entries zero).
```json
{
  "3": {
    "3": 1
  },
  "5": {
    "4": 1
  },
  "9": {
    "5": 2
  },
  "11": {
    "5": 1
  },
  "13": {
    "5": 1
  },
  "15": {
    "5": 2,
    "6": 2
  },
  "17": {
    "6": 2
  },
  "19": {
    "6": 2
  },
  "23": {
    "6": 4
  },
  "25": {
    "6": 2,
    "7": 1
  },
  "27": {
    "6": 2,
    "7": 3
  },
  "29": {
    "6": 4,
    "7": 2
  },
  "31": {
    "6": 2,
    "7": 2
  },
  "33": {
    "6": 5,
    "7": 3
  },
  "35": {
    "7": 2
  },
  "37": {
    "6": 5,
    "7": 2
  },
  "39": {
    "7": 2
  },
  "41": {
    "6": 1,
    "7": 5
  },
  "43": {
    "6": 2,
    "7": 2
  }
}
```
In particular H=7 and H=21 have no strong atoms, and neither can factor into available smaller atom values (21=3*7). All other odd values through 43 do occur. The old random search is completely replaced by the finite strong-order cutoff; this confirms accepted earlier gaps rather than making a claim about all odd integers.

## Explicit finite-value polynomial
Let a_h(z)=sum_{strong types of count h} z^order, h>1. For a fixed h, the full isomorphism count generating function C_h(z) over n is
  sum_{k>=0} sum_{h_1...h_k=h, h_i>1} prod_i a_(h_i)(z)/(1-z)^(k+1).
The tuple is ordered; singleton SCCs can be placed in exactly k+1 gaps. This is an exact bounded rational generating function for every h once its atoms are known. For example:
 C_15=(2z^5+2z^6)/(1-z)^2+2z^7/(1-z)^3;
 C_27=(2z^6+3z^7)/(1-z)^2+4z^8/(1-z)^3+z^9/(1-z)^4;
 C_35=2z^7/(1-z)^2;
 C_21=0.
All nonempty fibers have an eventual polynomial in n with degree given by the largest feasible number of nontrivial atom factors, not simply the number of prime factors when missing atoms occur. This makes the small-value fiber polynomial explicit, including prime 23 with four strong atom types at order six.

## Replay
Canonicalize all boards by adjoining a vertex to every canonical predecessor with all possible contact patterns; compare all permutations within score classes. Use ordinary subset DP H and two reachability tests for strongness.
```js
function perms(a){if(!a.length)return [[]];return a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[v,...p]))}
function key(A){let n=A.length,score=A.map(r=>r.reduce((s,x)=>s+x,0)),groups=[...new Set(score)].sort((a,b)=>a-b).map(s=>perms(score.map((x,i)=>x===s?i:-1).filter(i=>i>=0)));let ps=[[]];for(let group of groups)ps=ps.flatMap(p=>group.map(q=>p.concat(q)));let min=Infinity;for(let p of ps){let x=0,b=1;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){x+=b*A[p[i]][p[j]];b*=2}min=Math.min(min,x)}return min}
function decode(n,m){let A=Array.from({length:n},()=>new Uint8Array(n)),b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=m>>b++&1;A[j][i]=1-A[i][j]}return A}
function H(A){let n=A.length,N=1<<n,d=new Float64Array(N*n);for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++){let x=d[m*n+i];if(!x)continue;for(let j=0;j<n;j++)if(!(m>>j&1)&&A[i][j])d[(m|1<<j)*n+j]+=x}let h=0;for(let i=0;i<n;i++)h+=d[(N-1)*n+i];return h}
function strong(A){let n=A.length;for(let rev of [0,1]){let s=1;for(let t=0;t<n;t++)for(let i=0;i<n;i++)if(s>>i&1)for(let j=0;j<n;j++)if(rev?A[j][i]:A[i][j])s|=1<<j;if(s!==(1<<n)-1)return false}return true}
let masks=[0],atoms={};
for(let n=2;n<=8;n++){let set=new Set();for(let m of masks){let A=decode(n-1,m);for(let x=0;x<1<<(n-1);x++){let B=A.map((r,i)=>[...r,(x>>i)&1]);B.push([...A.map((_,i)=>1-((x>>i)&1)),0]);set.add(key(B))}}masks=[...set];let min=Infinity;
 for(let m of masks){let A=decode(n,m);if(!strong(A))continue;let h=H(A);min=Math.min(min,h);if(h<=43){atoms[h]??={};atoms[h][n]=(atoms[h][n]||0)+1}}
 console.log(n,masks.length,min)
}
console.log(atoms)
```
Archive lenses: [OU coding duality](https://github.com/eliottcassidy2000/math/commit/32363057cfccc59a2840f5c944061bc38b191a3c), [bounded small modulus](https://github.com/eliottcassidy2000/math/commit/25872952c76120bb65880fb446a7ce54f431a737), [Motzkin cross-wiring obstruction](https://github.com/eliottcassidy2000/math/commit/8124f5a59a813f364aa0fab9198bbb579e80a155). These distinguish a finite coding bank from unbounded ambient size, the cutoff from the actual proof at the finite base, and additive counts from multiplicative concatenations. Peer [Hadamard's third depth rung classification](https://github.com/eliottcassidy2000/each-problem/commit/99c6a0d0499d015f190149b953541ed18303d184) controls the spectrum by packing depth; here vertex-pancyclic growth controls the size of a strong atom of fixed H.
