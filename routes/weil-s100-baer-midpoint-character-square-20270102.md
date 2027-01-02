# S100: Singer–Baer midpoint bijection and exact character square

AI-assisted research. Source [S100 session receipt](https://github.com/eliottcassidy2000/math/commit/43a4a6c876e0687d570125c7302d87beda08dcdb). The numerical coincidences 7 and 21 do not establish the reason for Hamilton-count nonrealizability. In Paley 7 there are FOURTEEN cyclic triples, not seven: the translates of {0,1,3} and of its negative are two disjoint translation-orbit Steiner systems. (Both triples are cyclic for step set {1,2,4}; their differences cover every nonzero residue once. The two translate families are disjoint and regularity gives exactly 14 cyclic triples.) Thus the source's Fano identification concerns a designated incidence subsystem, not all triangles. The Baer partition statement does have a precise all-prime-power extension.

## Theorem (all prime powers q)
Write n=q²+q+1, m=q²−q+1. In the Singer group G=F_(q^6)^*/F_(q²)^*=C_n×C_m, the trace-zero line D has fibers D_0⊂C_n of size q+1 and exactly one f(t)∈C_n for each nonzero t∈C_m. The subgroup C_n consists of the projective image of F_(q³)^*, and its m cosets partition PG(2,q²) into Baer subplanes. Normalize coordinates by exponents modulo n and m; then f(t)=f(−t).

Let M be the set of all midpoints (a+b)/2 in C_n with a,b∈D_0, allowing a=b. The quotient of nonzero t by sign maps bijectively under f onto C_n\M. In particular |M|=(q+1)(q+2)/2, |C_n\M|=q(q−1)/2=(m−1)/2. For each nontrivial character χ of C_n this implies the exact signed square
`sum_{(h,t) in D} χ(h) = −(sum_{a in D_0} χ(a/2))².`
When q is even, Frobenius 2 preserves D_0, so the inner sum also equals sum_{a in D_0} χ(a). This lifts the *actual marked* difference-set character, not just its magnitude. It is independent of a Hamilton realization of n or m.

Proof. The two subgroup sizes are coprime: gcd(n,m)=gcd(n,2q)=1, since n is odd and prime to q. Each coset of F_(q³)^* F_(q²)^*/F_(q²)^* is a Baer plane: F_(q³) is 3-dimensional over F_q, and an F_q-basis is independent over F_(q²) by the coprime extension degrees (equivalently F_(q³) and F_(q²) are linearly disjoint). Restriction of any F_(q²)-linear equation to that basis is an F_q-linear map to F_(q²); it has rank one or two, hence intersects each coset plane in q+1 or 1 points. The trace-zero line meets the zero coset in q+1 points because on F_(q³) its three summands are exactly the F_(q³)/F_q trace. Total q²+1 line points therefore force every other coset to meet in one. The q³-Frobenius fixes the first exponent coordinate and negates the second, since q³−1=(q−1)n and q³+1=(q+1)m, and preserves trace zero. Hence f(t)=f(−t).

The line D is a perfect difference set: for any nonidentity projective multiplier g, D and gD are distinct lines, since the nondegenerate trace pairing makes their defining forms proportional only for scalar g; they intersect in one point. Equivalently each nonzero G-difference has one ordered representation. The same reasoning over F_q gives this property for D_0 in C_n. If a+b=c+d with a≠c then a−c=d−b forces (a,c)=(d,b); if a=c then b=d. Thus the midpoint map on unordered pairs with repetition is injective.

For t≠0, if 2f(t)=a+b with a,b∈D_0, then the pairs [(f(t),t),(a,0)] and [(b,0),(f(−t),−t)] yield the same nonzero difference in G, a contradiction. If f(t)=f(s) with s≠±t, the pairs [(f(t),t),(f(s),s)] and [(f(−s),−s),(f(−t),−t)] likewise give the same nonzero difference. So f is injective on sign orbits into the complement. Exact cardinalities prove surjectivity.

Finally 2 sum_{x in M} χ(x)=(sum_{a∈D_0}χ(a/2))²+sum_{a∈D_0}χ(a), by the unordered sum identity. Sum over D by fibers is sum_{D_0}χ+2 sum_{C_n\M}χ, and the full character sum on C_n is zero. This proves the signed square. The Frobenius 2 identity applies in characteristic 2 because trace commutes with squaring.

A further literal marked difference partition: for any t≠0 the sets f(t)−D_0 and D_0−f(t), together with the singleton differences f(s+t)−f(s) for s≠0,−t, partition C_n. This follows from unique difference representation and their total size 2(q+1)+(m−2)=n. It preserves the actual quotient direction t, exactly as in the team's ordered voltage charts, rather than averaging their counts.

## Exact replay
The following uses an explicit finite field cyclic multiplication construction, testing the primitive polynomial by traversal of every nonzero element, then trace-zero tests and all midpoint/fiber conditions.
```js
function check(p,r){
 const q=p**r, degree=6*r, size=p**degree,L=size-1,n=q*q+q+1,m=q*q-q+1,N=n*m;
 let pos=null,poly=null;
 function mulx(a,c){let top=Math.floor(a/(size/p)), b=(a%(size/p))*p;if(!top)return b;let o=0,place=1;for(let i=0;i<degree;i++){o+=((Math.floor(b/place)%p-top*(Math.floor(c/place)%p)+p*p)%p)*place;place*=p;}return o}
 for(let c=1;c<size;c++){if(c%p===0)continue;let ar=new Int32Array(L),x=1,i=0;for(;i<L;i++){ar[i]=x;x=mulx(x,c);if(x===1||x===0)break;}if(i===L-1&&x===1){pos=ar;poly=c;break;}}
 if(!pos)throw Error("primitive polynomial");
 const add=(x,y)=>{let out=0,b=1;for(let i=0;i<degree;i++){out+=((Math.floor(x/b)%p+Math.floor(y/b)%p)%p)*b;b*=p}return out};
 const fibers=Array.from({length:m},()=>[]);
 for(let e=0;e<N;e++){if(add(add(pos[e],pos[e*q*q%L]),pos[e*q*q*q*q%L])===0)fibers[e%m].push(e%n);}
 if(fibers[0].length!==q+1||fibers.slice(1).some(a=>a.length!==1))throw Error("fiber");
 const D=fibers[0], sum=new Set();for(let i=0;i<D.length;i++)for(let j=i;j<D.length;j++)sum.add((D[i]+D[j])%n);
 if(sum.size!==(q+1)*(q+2)/2)throw Error("Sidon");
 const marks=new Set();for(let t=1;t<=Math.floor(m/2);t++){let x=fibers[t][0];if(x!==fibers[m-t][0]||sum.has(2*x%n)||marks.has(x))throw Error("bijection");marks.add(x);}
 if(marks.size!==n-sum.size)throw Error("cardinality");
 return {q,poly,n,m,D,f:fibers.length<30?fibers.slice(1).map(a=>a[0]):undefined,marks:marks.size};
}
for(let [p,r] of [[2,1],[3,1],[2,2],[5,1],[2,3]])text(check(p,r));
```
q=2,3,4,5,8 verified, with midpoint-complement sizes 1,3,6,10,28 respectively. The q=2 Baer spread of PG(2,4) has the three projective Fano components and the one possible singleton height above both opposite quotient directions. This provides a common finite-field mechanism for every q, not a proof of Golay, Monster or forbidden-H assertions. 