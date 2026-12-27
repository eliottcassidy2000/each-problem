# Signed dyadic square-sum forest (archive transfer 431)

2026-12-27. Source: [S223 archived two-run rectangle and square-sum boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session223_root_changes_and_local_factors_20261107/README.md). Scope: induced square-sum graph on a sparse infinite carrier; no Fermat prime count or Chan–Pak cutoff follows.

Let M_a=2^a-1 and P_a=2^a+1 for a>=1. Identify equal *integer* vertices, in particular M_2=P_1=3. Join two distinct vertices if their sum is an integer square.

**Theorem.** The graph consists of one infinite rooted tree and the separate edge M_3--P_3 (7--9). The tree is the disjoint union of arms of length four meeting only at 1=M_1. For every positive even a the arm is
```
1 -- M_a -- P_(a+3) -- M_(a+3) -- P_a .
```
The squared edge lengths are respectively 2^a,9*2^a,16*2^a,9*2^a. Deleting 1 leaves four-vertex paths, plus the exceptional edge. No finite or infinite cycle is possible.

Proof. For two minus rails with a,b>=2 their sum is 2 mod4, impossible. If one exponent is 1, the sum is 2^b and is square exactly for even b. For two plus rails with exponents>=2 the same mod4 rejection holds. If a=1<b, the sum is 4+2^b. b=2 fails; otherwise it is square iff 1+2^(b-2) is an odd square. This last equation has only exponent 3, since (u-1)(u+1)=2^d forces the two consecutive even powers of two to be 2,4. Thus the only plus-plus edge is 3--33, already M_2--P_5. For opposite rails, equal exponents give 2^(a+1), square if a odd. Unequal exponents a<b give 2^a(1+2^(b-a)); the 2-adic exponent must be even and the preceding factorization forces b-a=3. These are exactly the stated edges. Equal odd exponent 1 gives 1--3 already, exponent 3 gives 7--9, and every other odd exponent is a+3 for a unique positive even a. All arm interiors are disjoint after the single identification. This proves the theorem.

**Prime subgraph.** After restricting to primality the only possible edges are P_(2^j)--M_(2^j+3), j>=1, with both endpoints prime; the rest of the prime vertices are isolated. Indeed M_a with even a>2 is composite, M_2=3 has only 1,33 as neighbors, 1 is not prime, P_b with odd b>1 is composite, and a plus prime has power-of-two exponent by elementary factorization. Hence this is an induced matching and not an odd-cycle (Petersen) carrier. The examples j=1,2,4 are (5,31),(17,127),(65537,524287), respectively. This is an existence criterion for *joint* prime edges, not a claim that those are all the prime pairs. For j>2 with j=2 mod3 the exponent 2^j+3 is divisible by 7 and greater than 7, ruling out its Mersenne neighbor. Similarly j>1, j=1 mod4 gives divisor 5; j>3, j=3 mod10 gives divisor 11. Thus a prospective sixth Fermat prime can be isolated even if the graph is exact.

Archive lenses:
- [Marked 25-reflection](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/selberg-square-sum-25-reflection-integral-edge-transform.md): here the actual four reflection constants give the endpoint translation 2^a; residue parity cannot recover that path.
- [Six-point Farey reflection orbit](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/first-25-farey-reflection-and-square-sum-seams.md): the conserved determinant there is distinct from the named integer squares here.
- [Layered bounded-load Smith orders](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/weil-layered-cycle-mersenne-fermat-bounded-load-smith.md): realizes both signed rails as orders, not merely as one-sign carrier. The edge criterion tests which order pairs can meet a square seam.
- Peer [Fermat square/aliquot chart](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/fermat-square-sum-odd-shell-primes-degree-25-euler-clock.md): the 3,4 lengths on the arm occur at the same dyadic scale; the 5-length from a Pythagorean completion is absent. This is a specific missing contact rather than an inference from 3,4,5.

Replay (JS BigInt; 32,385 pairs, 255 distinct vertices, 251 edges at exponent cutoff 128):
```js
const M=a=>(1n<<BigInt(a))-1n,P=a=>(1n<<BigInt(a))+1n,N=128;
const s=new Set(), want=new Set(), key=(a,b)=>a<b?`${a},${b}`:`${b},${a}`;
for(let a=1;a<=N;a++){s.add(M(a));s.add(P(a))}
function add(a,b){if(s.has(a)&&s.has(b)&&a!==b)want.add(key(a,b))}
add(M(3),P(3));
for(let a=2;a<=N;a+=2){add(1n,M(a));add(M(a),P(a+3));add(P(a+3),M(a+3));add(M(a+3),P(a))}
function sqrt(n){let lo=0n,hi=1n<<BigInt(Math.ceil(n.toString(2).length/2)+1);while(hi-lo>1n){let m=(lo+hi)>>1n;if(m*m<=n)lo=m;else hi=m}return lo}
const v=[...s];let checks=0,found=0;
for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++){let a=v[i],b=v[j],t=sqrt(a+b),yes=t*t===a+b;if(yes!==want.has(key(a,b)))throw Error(key(a,b));checks++;found+=yes}
console.log({checks,found,vertices:v.length})
```
