# Frobenius trace magic: all 2/3-power fields, a large-field barrier, and degrees through 35

Chronological S143/index 5160. Sources: [magic cubic classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session143_magic_square_cyclic_bridges_20261103/README.md) and the [Frobenius cube follow-up](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session143_frobenius_magic_followup_20261103/README.md). The archive proves the cubic exception q=5 and gives actual curves over F5. The results here concern the same nine consecutive trace labels -4,...,4, not arbitrary sets of curves or the magic square of nine distinct squares.

Let D_m(t,q) be the power trace of the roots of X^2-tX+q, equivalently D_0=2,D_1=t,D_m=t D_(m-1)-q D_(m-2). For elliptic curves of common field size q, the extension point count is q^m+1-D_m(t,q); an affine translation/reflection preserves magic-line equality and distinctness. We can therefore work with D_m.

**Theorem.** For a rearrangement into a magic square of nine DISTINCT numbers D_m(t,q), t=-4,...,4, with m positive and q a prime power, and with all nine trace labels in the Hasse interval:
1. Even m never works. m=1 is the linear magic family if the traces all exist. For m=3, q=5 is the sole field size (the known actual witness).
2. No odd m>=3 works when q is a power of 2 or 3.
3. No odd m>=3 works for any real q>=4m^2.
4. For every odd m=5,7,...,35 there is no real q at all, by the exact polynomial certificate below. Consequently the still-open formal prime-power problem at higher degree is confined to odd m>=37, q<4m^2, characteristic >=5. No claim for that whole region is made.

## Magic pair criterion
For odd m the trace values are symmetric under sign. Distinctness requires D_m(0,q)=0 to be the unique zero. In a 3-by-3 magic square of symmetric entries the line sum is zero; summing the four center lines shows the center is zero and opposite cells are negatives. Taking top-left and top-right entries x,y yields the array
```
  x    -x-y    y
 -x+y    0    x-y
 -y     x+y   -x
```
Thus the four sign pairs of nonzero entries must be realizable as x,y,x+y,x-y, in some signed order. This is both necessary and sufficient. Even m yields repeated entries at t and -t, hence fails distinctness.

## A p-adic isometry lemma
For odd prime p dividing the integer q, units t,u with t congruent to u mod p and t!=u, and positive odd m,
```
v_p(D_m(t,q)-D_m(u,q)) = v_p(t-u)+v_p(m).
```
The same applies to sum after replacing u by -u. To prove it, the recurrence gives
D_m(t,q)=sum_j (-1)^j A_j q^j t^(m-2j), where A_j=m/(m-j) binom(m-j,j), j=0,...,(m-1)/2. For j>=1,
```
A_j (m-2j)=m binom(m-j-1,j).
```
The integer lifting-the-exponent formula for odd p gives v_p(t^k-u^k)=v_p(t-u)+v_p(k) for positive k. Hence every correction term j>=1 has valuation at least v_p(t-u)+v_p(m)+j v_p(q), strictly beyond the leading term j=0. No cancellation can change that leading valuation.

For q a power of 2 in the Hasse range q>=4, D_m(t,q)=t^m mod 4. For odd m>=3 there are two odd and two zero-mod-4 sign pairs (t=1,3 and t=2,4 respectively). In the magic criterion x,y must both be odd: one odd and one even would make three odd pairs, and two even none. Of x+y,x-y exactly one is 2 mod 4, impossible for the two even trace pairs.

For q a power of 3 in the Hasse range q>=9, every term of D_m(3,q) is divisible by 3^m since v_3(q)>=2. The other three traces are units. In the magic criterion, if the unique zero-mod-3 trace is x or y, the sum or difference of the two other derived unit traces is twice the zero-mod-3 trace; if it is x+y or x-y, a signed pair of units sums/differs to that trace directly. Thus two distinct signed labels from {1,2,4} must have trace difference divisible by 3^m. Divisibility by 3 first forces the signed labels congruent mod 3, because odd powers are bijective on F3 units. Every such signed label difference is ±3 or ±6, v_3=1. The lemma forces v_3=1+v_3(m)<m for m>=3, a contradiction.

## Real large-field barrier
For q>=4m^2, m>=3 odd, put a=arcsin(t/(2 sqrt(q))) for 0<=t<=4. The sign-normalized power trace is
F(t)=(-1)^((m-1)/2)D_m(t,q)/(m q^((m-1)/2))=(2 sqrt(q)/m) sin(m a).
Here m a <= m*(t/(2sqrt(q)))/sqrt(1-t^2/(4q)) <= 3/sqrt(8)<pi/2 by integrating the derivative of arcsin. Thus F is strictly increasing; its derivative is cos(m a)/cos a, with F'(0)=1. For t>0 the derivative decreases, because its derivative with respect to a has sign tan(a)-m tan(m a)<0. So F is strictly concave and F(0)=0, giving F(t)<=t and F(u)+F(v)>F(u+v) for positive u,v with u+v<=4.

Using sin z>=z-z^3/6 on this interval and a>=t/(2sqrt(q)) gives F(4)>=4(1-(9/8)/6)=13/4>3. Hence F(1)+F(2)<=3<F(4); F(1)+F(3)>F(4) by concavity; F(2)+F(3)>F(4) by strict increase. But in the magic criterion the greatest absolute value is always the sum of two distinct smaller absolute values (choose signs of x,y equally), contradictory. This supplies an explicit large-field exclusion at every odd extension degree, uniformly.

## Exact bounded-degree algebraic certificate
For each m odd 3,...,35, form the four polynomials D_m(1,q),...,D_m(4,q) in q by the recurrence. For each of 24 permutations and 16 signs, take signed polynomials x,y,z,w and test gcd(x+y-z,x-y-w) over Q[q]. For m=3 the only nonconstant gcd, normalized primitively, is q-5. Every gcd for m=5,...,35 is constant. There are 6,528 exact polynomial-gcd checks. Because a common real algebraic or transcendental root would force nontrivial polynomial gcd, this is an all-q statement for the listed m, not a search across field sizes.

The following standalone JS uses BigInt primitive pseudo-remainder arithmetic; no numerics or floating-point root extraction.
```javascript
function need(x,m){if(!x)throw Error(m)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function prim(a){
 while(a.length&&a[a.length-1]===0n)a.pop();
 if(!a.length)return a;
 let g=a.reduce(gcd,0n);if(a[a.length-1]<0n)g=-g;
 return a.map(x=>x/g)
}
function rem(a,b){
 a=prim([...a]);let lc=b[b.length-1];
 while(a.length>=b.length){
   let k=a.length-b.length,c=a[a.length-1];a=a.map(x=>x*lc);
   for(let j=0;j<b.length;j++)a[k+j]-=c*b[j];a=prim(a)
 }
 return a
}
function pgcd(a,b){
 a=prim(a);b=prim(b);
 while(b.length){let r=rem(a,b);a=b;b=r}
 return a
}
function dick(t,m){
 let a=[2n],b=[BigInt(t)];
 for(let k=2;k<=m;k++){
   let c=Array(Math.max(a.length+1,b.length)).fill(0n);
   for(let i=0;i<b.length;i++)c[i]+=BigInt(t)*b[i];
   for(let i=0;i<a.length;i++)c[i+1]-=a[i];
   [a,b]=[b,c]
 }
 return b
}
function perms(a){
 if(!a.length)return [[]];
 return a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p]))
}
let count=0,result=[];
for(let m=3;m<=35;m+=2){
 let pol=[null,...[1,2,3,4].map(t=>dick(t,m))],seen=new Set;
 for(let p of perms([1,2,3,4]))for(let b=0;b<16;b++){
   let a=p.map((t,i)=>pol[t].map(x=>x*(b>>i&1?-1n:1n)));
   let f=a[0].map((x,i)=>x+a[1][i]-a[2][i]);
   let g=a[0].map((x,i)=>x-a[1][i]-a[3][i]);
   let d=pgcd(f,g);if(d.length!==1)seen.add(d.join(","));
   count++;
 }
 need(m===3?seen.size===1&&seen.has("-5,1"):seen.size===0,"gcd");
 result.push([m,[...seen]]);
}
need(count===6528,"count");console.log({count,result});
```

The earlier all-degree F5 result is narrower in field size and stronger in extension degree; the new barriers are complementary and do not subsume that proof. The determinant sign, p-adic norm label, and exact physical magic-line sums are distinct invariants. No new squarehood or BSD consequence is claimed.
