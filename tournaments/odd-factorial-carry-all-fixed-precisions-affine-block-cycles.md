# All fixed p-adic precisions of odd-type Burnside sums via affine block cycles

The [p³ small-prime carry shortcut](https://github.com/eliottcassidy2000/each-problem/commit/79534150454a93a8ed28a60cc8dc0cbd8f6d2bc9) classifies codimension-zero, one and two stabilizers under independent translations of marked p-blocks. There is an exact generalization: the actual stabilizer dimension is the number of **good affine block cycles**, with no need to enumerate subspaces. As a result every fixed precision p^a, for fixed p and a, uses O_{p,a}(n) odd-type weight evaluations. This does not give a uniform polynomial algorithm at growing a=v_p(n!).

Let n=pq+r, 0<=r<p, where p is odd. Partition the labeled vertices into q marked p-blocks, each identified with F_p, and r spare vertices. Let P=F_p^q act by independent translations on the blocks, by conjugation on permutations. For an arbitrary weight f on odd cycle types (set f=0 on types with an even cycle), seek
```
W(n)=sum_(sigma in S_n) f(type sigma) mod p^a.
```

## Exact stabilizer classification

Given a permutation sigma, call a sequence of distinct p-blocks a good length-l block cycle if sigma sends each entire block affinely onto the next, cyclically, and the product of its nonzero affine multipliers is one. For l=1 this means the block map is a translation (including zero). Good cycles form a unique family of disjoint block cycles.

Claim: the stabilizer of sigma in P has dimension exactly the number of good block cycles. If a commuting translation vector x has x_i!=0, the orbit of that rotation is all of block i. Its image under sigma must be a full block j carrying a nonzero x_j. Commutation forces the map from i to j to be affine, with multiplier x_j/x_i. The nonzero coordinates therefore traverse whole affine block cycles and the multiplier product must be one. Conversely on each good block cycle, choosing x on one block determines the rest by its affine multipliers and closes consistently; choices are independent on distinct good cycles. All residual block coordinates must be zero. This proves the claim, even if there are other inter-block affine maps that do not form a good cycle.

Let z be the number of blocks in the residual permutation (together with all r spares), and a_l the number of good cycles of length l. Since an even l yields even actual cycles (length l or lp), the odd-type filter requires every l odd. On a good l-cycle, the product of affine maps returns to the starting block by a translation. A zero return translation contributes p ordinary length-l cycles and a nonzero translation contributes one length-lp cycle. There are (p-1)^(l-1) choices of multiplier list with product1 and p^(l-1) translation choices per prescribed return translation. Thus its cycle-type monomial is represented by
```
G_l(X) = [p(p-1)]^(l-1) (X_l^p+(p-1)X_(lp)).
```
Here X_l tracks an ordinary permutation cycle of length l, and X_l^p means multiplicity p.

The stabilizer codimension is exactly
```
D = q - sum_l a_l = z + sum_l (l-1)a_l.
```
The P-conjugation orbit has size p^D and constant type weight, so modulo p^a only D<a contributes. This is a full classification, not just the inequality on proportionality classes.

## Residual bank and formula

Define A_z(X) as the ordinary odd-permutation cycle inventory on the r+pz named sites (including designated p-block structure). It is explicit:
```
A_z(X)=sum_(mu partition of r+pz into odd parts) [(r+pz)!/z_mu] X^mu,
z_mu=prod_l l^(multiplicity_l)*multiplicity_l!.
```
Let B_z(X) be the inventory of residual odd permutations on those sites with no good affine block cycle. The unique decomposition above gives an exact triangular method for B_z with no enumeration of subspaces or individual permutations. Let U_g be the inventory of permutations on g marked blocks, with no spare sites, made entirely of good affine block cycles. U_0=1 and
```
U_g=sum_(l<=g odd) binom(g-1,l-1)(l-1)! G_l U_(g-l),
B_z=A_z-sum_(s<z) binom(z,s) B_s U_(z-s).
```
The first recurrence chooses the good cycle containing a fixed first block; the second chooses all residual blocks and the rest are uniquely good cycles. In particular only z<a is needed, a fixed small parameter.

The complete congruence is
```
W(n) = sum over z,a_l>=0:
    z+sum_l l a_l=q,
    z+sum_l (l-1)a_l<a,
    [q!/(z! prod_l l^(a_l) a_l!)]
    <f, B_z(X) prod_l G_l(X)^(a_l)>       mod p^a.
```
Here <f,P> applies f to each ordinary cycle-type monomial and sums with its coefficient. The sum enumerates all actual permutations having a small-codimension stabilizer exactly once; all excluded permutations come in divisible P-orbits. Everything is independent of the choice of the integer type weight.

For fixed p,a, every nontrivial good block cycle has l>=3 and consumes at least two defect units. The residual z, all such l and multiplicities a_l are bounded in terms of a; only the number a_1 of singleton translation blocks can grow. Expanding G_1^(a_1) has at most q+1 terms; all other expansions and the B_z inventory have fixed size. Hence the number of f evaluations is O_{p,a}(n). Coefficients can be generated with binomial recurrences and reduced mod p^a. This includes the p³ triple correction as the first non-singleton good block cycle. At precision increasing with n, the residual bank grows with p(a-1)+r; the formula by itself does not give the full odd-factorial carry in uniformly polynomial time.

## Integer replay

The following code implements the general inventory formula and tests whole exponent distributions against direct odd-part Burnside sums. For n=1..30, p=3,5,7 (where p<=n), and a=2,3,4,5, all 8916 coefficient comparisons pass.

```js
const fact=n=>{let f=1n;for(let i=2;i<=n;i++)f*=BigInt(i);return f};
const choose=(n,k)=>k<0||k>n?0n:fact(n)/fact(k)/fact(n-k);
const gcd=(a,b)=>b?gcd(b,a%b):a;
function* parts(n,a=1){if(!n){yield [];return}for(let j=a;j<=n;j+=2)for(const r of parts(n-j,j))yield [j,...r]}
const key=a=>a.sort((x,y)=>x-y).join(","),parse=k=>k?k.split(",").map(Number):[];
const ex=a=>{let m=new Map();for(let l of a)m.set(l,(m.get(l)||0)+1);
 let E=0,A=[...m];for(let i=0;i<A.length;i++){let[l,k]=A[i];E+=k*(l-1)/2+k*(k-1)/2*l;
 for(let j=0;j<i;j++)E+=k*A[j][1]*gcd(l,A[j][0])}return E};
const zn=a=>{const m=new Map();for(const x of a)m.set(x,(m.get(x)||0)+1);
 let z=1n;for(const [l,k]of m)z*=BigInt(l)**BigInt(k)*fact(k);return z};
const mk=(n,mod)=>{let M=new Map;for(const a of parts(n))M.set(key(a),fact(n)/zn(a)%mod);return M};
const plus=(out,k,v,mod)=>out.set(k,((out.get(k)||0n)+v)%mod);
function conv(out,A,B,s,mod){
 for(const [x,a]of A)for(const [y,b]of B)if(a&&b)plus(out,key([...parse(x),...parse(y)]),s*a*b,mod)
}
function goodType(p,L,mod){
 let M=new Map,c=(BigInt(p)*BigInt(p-1))**BigInt(L-1)%mod;
 M.set(key(Array(p).fill(L)),c);M.set(String(p*L),c*BigInt(p-1)%mod);return M
}
function residual(p,r,a,mod){
 let G=[new Map([["",1n]])],B=[];
 for(let z=1;z<a;z++){let M=new Map;for(let L=1;L<=z;L+=2)
  conv(M,goodType(p,L,mod),G[z-L],choose(z-1,L-1)*fact(L-1),mod);G.push(M)}
 for(let z=0;z<a;z++){let M=mk(r+p*z,mod);for(let s=0;s<z;s++)conv(M,B[s],G[z-s],-choose(z,s),mod);B.push(M)}
 return B
}
function poly(n,p,a){
 let q=Math.floor(n/p),r=n%p,mod=BigInt(p)**BigInt(a),B=residual(p,r,a,mod),out=new Map;
 function chooseCycles(z,L,used,cost,cs){
  if(L>a){
   let a1=q-z-used;if(a1<0)return;
   let coeff=fact(q)/fact(z)/fact(a1);
   for(const [l,k]of cs)coeff/=BigInt(l)**BigInt(k)*fact(k);
   coeff%=mod;if(!coeff)return;
   let types=new Map([["",1n]]);
   for(const [l,k]of [...cs,[1,a1]])if(k){
    let group=new Map;
    for(let h=0;h<=k;h++){
     let c=choose(k,h)*BigInt(p-1)**BigInt(h)*(BigInt(p)*BigInt(p-1))**BigInt((l-1)*k);
     group.set(key([...Array(p*(k-h)).fill(l),...Array(h).fill(p*l)]),c%mod)
    }
    let t=new Map;conv(t,types,group,1n,mod);types=t
   }
   for(const [mu,v]of B[z])for(const [ss,w]of types)if(v&&w)
    plus(out,String(ex([...parse(mu),...parse(ss)])),coeff*v*w,mod);
   return
  }
  for(let k=0;k*(L-1)+cost+z<a&&used+k*L<=q-z;k++)
   chooseCycles(z,L+2,used+k*L,cost+k*(L-1),k?[...cs,[L,k]]:cs)
 }
 for(let z=0;z<a&&z<=q;z++)chooseCycles(z,3,0,0,[]);
 return [out,mod]
}
let checks=0;
for(let n=1;n<=30;n++)for(let p of [3,5,7])if(p<=n)for(let a of [2,3,4,5]){
 let [out,mod]=poly(n,p,a),D=new Map;
 for(const mu of parts(n))plus(D,String(ex(mu)),fact(n)/zn(mu),mod);
 for(const k of new Set([...out.keys(),...D.keys()])){
  const m=x=>((x||0n)%mod+mod)%mod;
  if(m(out.get(k))!==m(D.get(k)))throw Error("coefficient");
  checks++;
 }
}
console.log(checks);
```

For the existing n=1000, H=246000 high carry, take f=1_(E>=H) 2^(E-H) and use the exponent inventory from poly. Independent runs at higher precision give:
```
p     p^4 residue    p^5 residue
3           6           168
5         590          3090
7         500          2901
11      10098          not computed
```
Every computed p^4 residue reduces to the previously published p³ residue (6,90,157,781 respectively); each computed p^5 residue reduces to its p^4 entry. These are only the indicated low p-adic digits of the odd-factorial carry. No full middle binary window is asserted.

The exact stabilizer cycle parameterization is another instance of retaining literal subgroup actions rather than merely their order bounds, as in the [higher phase register exponent](https://github.com/eliottcassidy2000/each-problem/commit/985ad42e6fef333eeadee1df35a4bf4f0f8d181d). The fixed-precision result does not imply a cheap evaluation for growing factorial precision.
