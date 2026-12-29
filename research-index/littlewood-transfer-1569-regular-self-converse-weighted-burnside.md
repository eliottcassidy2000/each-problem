# Transfer 1569 — regular self-converse classes from half-order tournament scores

Source [Oracle May29 S3-bonus](https://github.com/eliottcassidy2000/math/commit/09acbb1493bfe4c65fd90096ca44bdbe851536af), actual1305/raw1306. Its `numSC_zero_iff` uses an undirected self-complementary graph congruence; it contradicts actual tournament converse counts and its own n=3 axiom. The transitive tournament is self-converse at every order. Refine prior signed Burnside counts by actual regularity.

## Theorem

Let n=2m+1, m≥1. For an odd partition λ=(d₁,...,d_k) of m, put z_λ=∏_d d^{a_d}a_d!, g_ij=gcd(d_i,d_j). Let C_λ count labeled regular tournaments compatible with a specified anti-permutation of vertex cycle type (2d₁,...,2d_k,1). The [anti-cycle score law](https://github.com/eliottcassidy2000/each-problem/commit/386461db7b2c85cade9d37aa1e1b1776d51f8d22) yields
```
C_λ=2^((m−k)/2) CT [
 ∏_i (x_i+x_i^(-1))^((d_i−1)/2)(x_i+2+x_i^(-1))
 ∏_(i<j)(x_i^(d_j/g_ij)+x_i^(-d_j/g_ij)
        +x_j^(d_i/g_ij)+x_j^(-d_i/g_ij))^g_ij ].
RSC(2m+1)=∑_(λ odd partition m) C_λ/(2^k z_λ).
```
Here RSC counts unlabeled regular self-converse tournaments. For the principal λ=1^m term a recursive weighted tournament identity is
```
C_(1^m)=2^m∑_(Q labeled tournament on m) ∏_v binom(d_Q(v),floor(d_Q(v)/2)).
```
The principal Burnside contribution is equivalently the sum over unlabeled m-site tournaments of that score weight divided by their automorphism group order. This is a precise half-order dictionary with a tilted selector tournament, not the unrestricted A000568 recurrence.

## Proof

A tournament's automorphism group has odd order: a nonidentity involution would swap a pair while preserving its arc. If T is self-converse, the union of automorphisms and anti-automorphisms is a group of twice that odd order. Sylow gives an anti-involution, unique up to conjugacy by Aut(T); it has exactly one fixed site at odd order. Fix such a permutation τ on the labels. Its centralizer C₂ wr S_m acts on τ-compatible regular tournaments. Its orbits are exactly regular self-converse isomorphism classes: an isomorphism between two such boards transports τ to an anti-involution and a target automorphism conjugates it back. Burnside applies.

An element g in the centralizer which fixes a tournament has odd order, hence odd cycles on the m pairs and positive cycle sign products. For λ the element count is (m!/z_λ)2^(m−k), since each d-cycle has 2^(d−1) positive sign assignments. Let D=lcm(d_i), odd. The product φ=τg has vertex cycle type (2d_i,1); φ^D=τ and φ²=g² generates g. Thus φ-compatible orientations are exactly the common τ-anti and g-auto orientations. Divide by the centralizer cardinality 2^m m! to get the Burnside formula.

To extract C_λ use the score law divided by 2. In cycle i, odd-distance signs contribute ±1, the antipodal and fixed-site signs together give ±1 or 0 with multiplicities 1,2,1. **The (d_i−1)/2 even-distance signs are free zero-score bits**: retaining them gives the displayed prefactor. Omitting them would give a fractional Burnside count already at n=7. Across i,j, pair even and odd relative phase signs. Each pair of signs sends a signed weight to exactly one endpoint, ±d_j/g or ±d_i/g; there are g independent pairs. The product and constant term test all named scores simultaneously. At all x_i=1 the factored polynomial gives exactly the full unconstrained orientation count.

For λ=1^m, interpret each chosen endpoint in the pair factor as the winner of an arc in a selector tournament Q on the m paired sites. At a site with a=d_Q(v) wins, summing the incoming sign choices and two local bits gives CT (x+x^(-1))^a(x+2+x^(-1))=2 binom(a,floor(a/2)). For even a only the central term, with coefficient two, contributes; for odd a the two equally large adjacent terms contribute. Choices factor conditional on Q. This gives the identity and literal selector multiplicity.

## Exact arithmetic

n | 3 | 5 | 7 | 9 | 11 | 13 | 15
---|---|---|---|---|---|---|---
RSC(n) | 1 | 1 | 3 | 15 | 229 | 11237 | 1759869
C_(1^m) | 2 | 8 | 112 | 5248 | 865536 | 516676608 | 1135180457984

At n=7 the principal contribution is 112/48, and the type (3) contributes 4/6, giving 3. At n=13, C_(1,1,1,3)=3264, C_(1,5)=48, C_(3,3)=768. Odd partitions all tested through m=7 by exact integer polynomial DP and half-order selector expansion. Independent reviewer confirmed the method and caught the zero-score prefactor, restored and replayed.
```javascript
const fact=n=>{let p=1n;for(let i=2;i<=n;i++)p*=BigInt(i);return p}, bin=(n,k)=>fact(n)/(fact(k)*fact(n-k)), gcd=(a,b)=>b?gcd(b,a%b):a;
function ident(m){let d=Array(m).fill(0),pairs=[];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)pairs.push([i,j]);let W=0n,c=Array.from({length:m},(_,i)=>bin(i,Math.floor(i/2)));function go(q){if(q===pairs.length){let p=1n;for(let a of d)p*=c[a];W+=p;return}let [i,j]=pairs[q];d[i]++;go(q+1);d[i]--;d[j]++;go(q+1);d[j]--}go(0);return W*(1n<<BigInt(m))}
function ct(ds){let k=ds.length;if(ds.every(x=>x===1))return ident(k);let M=new Map([[Array(k).fill(0).join(','),1n]]);function mul(terms){let R=new Map();for(let [s,c] of M){let v=s.split(',').map(Number);for(let [i,j,a,b,w]of terms){let v2=v.slice();v2[i]+=a;if(j>=0)v2[j]+=b;let key=v2.join(',');R.set(key,(R.get(key)||0n)+c*w)}}M=R}
for(let i=0;i<k;i++){for(let t=0;t<(ds[i]-1)/2;t++)mul([[i,-1,1,0,1n],[i,-1,-1,0,1n]]);mul([[i,-1,1,0,1n],[i,-1,0,0,2n],[i,-1,-1,0,1n]]);for(let j=i+1;j<k;j++){let g=gcd(ds[i],ds[j]);for(let t=0;t<g;t++)mul([[i,-1,ds[j]/g,0,1n],[i,-1,-ds[j]/g,0,1n],[j,-1,ds[i]/g,0,1n],[j,-1,-ds[i]/g,0,1n]])}}return (M.get(Array(k).fill(0).join(','))||0n)*(1n<<BigInt((ds.reduce((a,b)=>a+b,0)-k)/2))}
function partitions(m,lo=1){if(m===0)return [[]];let out=[];for(let d=lo;d<=m;d+=2)for(let p of partitions(m-d,d))out.push([d,...p]);return out}
function count(m){let den=(1n<<BigInt(m))*fact(m),sum=0n,terms=[];for(let ds of partitions(m)){let z=1n,D=new Map();for(let d of ds){z*=BigInt(d);D.set(d,(D.get(d)||0)+1)}for(let a of D.values())z*=fact(a);let C=ct(ds),weight=(1n<<BigInt(m-ds.length))*fact(m)/z;sum+=weight*C;terms.push([ds,C.toString()])}if(sum%den!==0n)throw [m,sum,den];return {m,n:2*m+1,classes:String(sum/den),terms}}

for(let m=1;m<=7;m++)console.log(count(m));
```

Crosswalk: [prior signed Burnside asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/07098ec46f811a59bcf192c69bd0e85603c78fe9), [named anti-involution centralizer](https://github.com/eliottcassidy2000/each-problem/commit/c15c7157fe466d4a2b682c679bb4b8d0ece297b1), [anti-cycle score fourth coupling](https://github.com/eliottcassidy2000/each-problem/commit/386461db7b2c85cade9d37aa1e1b1776d51f8d22), [Hardy's exact multi-cycle parity regime](https://github.com/eliottcassidy2000/each-problem/commit/eaa00d8286618363c64245ada5ebd41846e6830f). The last distinguishes feasible cycle type from its multiplicity, which the constant term supplies. No claim of new Lean build or general Chan–Pak proof.
