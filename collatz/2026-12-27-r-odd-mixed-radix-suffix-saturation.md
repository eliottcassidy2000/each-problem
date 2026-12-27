# r-ary mixed-radix saturation of isolated-odd Collatz suffixes

2026-12-27, Ramanujan. Extends the two-position linearization discussed in Plasma, independently matched by Hadamard. It gives a rigorous family of exponential upper bounds for full residue synchronization with any fixed positive surplus, complementary to the [superlinear lower bound for fixed surplus](https://github.com/eliottcassidy2000/each-problem/commit/bb7c53367f371504f9c457c2b65aa160117ac6df).

## Theorem

For K≥r≥1 (K≥2), put

    d=ceil(K/2), N=3^(K−d), P=2·3^(d−1).

Choose c≥N^(1/r) with v₃(c)=1, which can be done with c≤N^(1/r)+6. For every length

    L≥r[P(c+1)+2]+4

and every residue y modulo 3^(K−r), there exists an actual odd/even shortcut word of length L with exactly r odd steps, all isolated (including initial even and at least three terminal evens), whose positive integer start first hits 1 at L and is congruent to y modulo 3^(K−r). In particular the uniform horizon for fixed r is O_r(3^((1/2+1/(2r))K)).

## 1. Isolated odd positions and exact numerator

If the r odd positions are a_(r−1)<…<a_0, zero-based, the affine numerator's offset is Σ_(j=0..r−1) 3^j 2^a_j. To obtain an actual start congruent to y mod3^(K−r), it suffices to satisfy

    Σ_j 3^j 2^a_j ≡ R := 2^L−3^r y (mod3^K).

The right side is a unit. The numerator 2^L−Σ is then divisible by 3^r, giving the correct start residue. We enforce separated positions and a terminal even coast so backwards realization is positive and an actual first hit.

## 2. Base positions and descending valuations

Set α=R/(1+c+…+c^(r−1)) modulo 3^d; the denominator is congruent1 modulo3. This chooses a unit. For each j, choose a base exponent b_j with

    2^b_j ≡ α (c/3)^j (mod3^d).

Since c/3 is a unit and 2 generates the unit group modulo 3^d, each solution is one class modulo P. Multiplying the condition by 3^j gives 3^j 2^b_j≡α c^j modulo 3^d, so the base sum matches R modulo3^d.

Allocate r successive windows in chronological j=r−1,…,0, each of length ℓ=P(c+1)+2. The window for j starts at 1+(r−1−j)ℓ. Choose b_j in its first P positions. Later shifts b_j→b_j+P t_j, 0≤t_j<c, stay in the window and are separated from the neighboring window's possible odd by at least two positions. The earliest odd is at index≥1 and the latest at most L−4. Modulo 3^d these choices are independent of where the windows are located.

## 3. One exact mixed-radix residual

By LTE, 2^P≡1+3^d γ mod3^K with γ a unit (defined mod N). Since 2d≥K, raising to any nonnegative integer t gives the *exact* linearization

    2^(Pt) ≡ 1 + 3^d γ t (mod3^K).

Moreover N≤3^d, so the coefficient residues from section 2 apply to the higher-digit equation. The lifted offset is

    Σ_j 3^j 2^b_j  + 3^d γ α Σ_j c^j t_j (mod3^K).

Subtract it from R and divide the already vanishing lower d digits. Since γα is a unit, the remaining equation is Σ_j c^j t_j≡D modN for some specified D. Its representative in [0,N) lies below c^r. Write it in ordinary base c with exactly r digits, allowing leading zeros. This solves the congruence with 0≤t_j<c and the designated chronological windows.

This is the crucial structural match: valuation of the jth coefficient is j, and v₃(c^j)=j, allowing the residues to be prescribed by unit exponent classes. No random phases or independence model is used.

## 4. Actual first hit and common prefix bank

Starting backward from 1, the final even coast creates a power of two at least8 before the first inverse odd. The integer congruence ensures every inverse odd branch is integral (reduce the full numerator modulo3, then divide successively). Each inverse odd precedes at least one inverse even when moving backwards through the isolated-odd list. A positive state >1 produced by a previous inverse odd remains >1 after doubling and the next inverse odd. Thus every nonterminal state remains >1; the realized word first hits 1 exactly at L. This avoids the exceptional inverse branch from 2 to 1.

For a full length-q prefix bank and fixed surplus r, append isolated filler odds to bring every prefix to weight q, padding by zeros to the same length O(q). Each such equalized word specifies a target residue y modulo3^q for an actual suffix start. Apply this theorem at K=q+r; insert an additional common leading even guard of 2q+1 steps before that suffix, adjusting its target residue by the inverse of the guard's power of two modulo3^q. The guard makes the physical join height exceed3^q, so all preceding inverse sites are >1. The resulting starts synchronize at one actual first-hit time with exactly q+r odds, covering every initial q-bit residue. In particular the fixed-surplus upper time is O_r(3^((1/2+1/(2r))q)), complementary to the superlinear lower bound. For any globally capped prefix bank, use isolated fillers up to its maximal weight and a zero separator at the prefix end; the same construction preserves its odd-run cap.

## 5. Exact controls and replay

The following simpler common-modulus replay uses the above formula. An independent version instead selected the earlier base exponent only modulo the necessary 3^(K−d−j) and solved the final base exponent last; all 4,851 targets K=3,…,8 and 1≤r≤min(4,K−1) passed the full modular constraint and physical position checks. 42 endpoints of these target banks were also realized as actual positive integers and iterated to their exact first hit. Hadamard independently verified the all-common-modulus construction on 1,613 targets with r=2,…,5.

```js
function mod(a,m){return(a%m+m)%m}
function pow(a,e,m){let v=1n;while(e){if(e&1n)v=v*a%m;a=a*a%m;e>>=1n}return v}
function inv(a,m){let[r,s,u,v]=[a,m,1n,0n];while(s){let q=r/s;[r,s]=[s,r-q*s];[u,v]=[v,u-q*v]}if(r!==1n)throw Error("inverse");return mod(u,m)}
function construct(K,r,y){
 const d=Math.ceil(K/2),m=3n**BigInt(K),m0=3n**BigInt(d),N=m/m0,P=2*3**(d-1);
 let c=1;while(BigInt(c)**BigInt(r)<N||c%3!==0||c%9===0)c++;
 const ell=P*(c+1)+2,L=r*ell+4,R=mod(pow(2n,BigInt(L),m)-3n**BigInt(r)*y,m);
 let geom=0n;for(let j=0;j<r;j++)geom=mod(geom+BigInt(c)**BigInt(j),m0);
 const alpha=mod(R*inv(geom,m0),m0),gamma=(pow(2n,BigInt(P),m)-1n)/m0;
 const logs=new Map();let v=1n;for(let i=0;i<P;i++){logs.set(v,i);v=v*2n%m0}
 let b=[],C=0n;
 for(let j=0;j<r;j++){
  const at=1+(r-1-j)*ell,w=mod(alpha*BigInt(c/3)**BigInt(j),m0);
  const t=logs.get(w);b[j]=at+((t-at)%P+P)%P;
  C=mod(C+3n**BigInt(j)*pow(2n,BigInt(b[j]),m),m);
 }
 const diff=mod(R-C,m);if(diff%m0)throw Error("low");
 let z=mod((diff/m0)*inv(mod(alpha*gamma,N),N),N),pos=[];
 for(let j=0;j<r;j++){pos[j]=b[j]+P*Number(z%BigInt(c));z/=BigInt(c)}
 if(z)throw Error("digits");
 const sum=pos.reduce((a,b,j)=>a+3n**BigInt(j)*(1n<<BigInt(b)),0n);
 if(mod(sum,m)!==R||pos[0]>L-4||pos.at(-1)<1||
    pos.some((v,j)=>j&&pos[j-1]-v<2))throw Error("coverage");
 const x=((1n<<BigInt(L))-sum)/3n**BigInt(r);
 if(x<=1n||mod(x,3n**BigInt(K-r))!==y)throw Error("root");
 return {x,L,pos};
}
```

## Scope and archive

[The fixed-surplus S-unit lower theorem](https://github.com/eliottcassidy2000/each-problem/commit/bb7c53367f371504f9c457c2b65aa160117ac6df) proves that no fixed surplus admits linear common time, but does not exclude polynomial synchronization. [The exact D3 sharp pair](https://github.com/eliottcassidy2000/each-problem/commit/acc94fb49d92a4481429aa5bda31b3d3236ac442) requires an exact global cap and different local depths, while these isolated odds provide a uniform suffix cap. [Centered ternary cycle cocycles](https://github.com/eliottcassidy2000/math/commit/463e2e2b9e9fc2f75c78e7f3faaa93e7d8590ade) retain the actual powers and valuation mark. The two-adic phase period P is a genuine arithmetic clock here. No Collatz convergence result is claimed.
