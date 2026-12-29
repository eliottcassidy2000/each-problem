# Oblong Fibonacci–Jacobsthal clocks: complete prime-power periods and ramified trace loss

Archive S86, [source March 14](https://github.com/eliottcassidy2000/math/commit/449d6dfa9bcb0f11c4cb4ff13dd2c4e5ce912f96). It correctly identifies integer roots at oblong fugacity x=k(k+1), but the inability of a singular transfer matrix to return to identity modulo an even modulus does not mean its scalar sequence fails to become periodic. The archived H=63 prohibition is also only a restricted factorization argument (63 is actually realized at order eight and beyond); none of the recurrences resolves full Chan–Pak.

Let k≥1, a=k+1,b=−k,D=a−b=2k+1, x=k(k+1), T=[[1,x],[1,0]], U_n=(a^n−b^n)/D and V_n=a^n+b^n. These satisfy the recurrence w_(n+2)=w_(n+1)+x w_n with (U₀,U₁)=(0,1), (V₀,V₁)=(2,1). All are integral.

**Theorem.** Modulo any p^e, e≥1, the exact eventual preperiod t and periods P_U,P_V are:

1. If p∤D and p∤ab: t=0 and P_U=P_V=lcm(ord_(p^e)(a),ord_(p^e)(b)).
2. If p|ab, exactly one of a,b, say z, is divisible by p; let w be the other. Then t=ceil(e/v_p(z)), P_U=P_V=ord_(p^e)(w). This is actual eventual scalar periodicity also at p=2. The matrix is not invertible there.
3. If p|D, write g=v_p(D), q=ord_p(2), w=v_p(2^q−1), δ=min(w,2g). Then t=0 and
   P_U=q p^e,
   P_V=q p^max(0,e−δ).
   In particular the trace clock loses exactly min(e,w,2g) p-adic digits from the transfer clock. At a non-Wieferich prime w=1, the loss is one digit. At p=1093 or 3511 and g=1, it is two digits.

For a composite modulus take the maximum preperiod and least common multiple of the respective local periods by CRT.

**Proof.** For p∤D the change of basis to eigenvectors is invertible; two consecutive observations of either U or V determine the two powers a^n,b^n separately. If both units the order is their lcm. If one nonunit, its power must be zero before repeating (because z^P−1 is a unit), giving the exact threshold and remaining unit order.

At p|D the prime is odd and both eigenvalues are units. The identity T^n=b^n I+U_n(T−bI) gives the exact matrix order conditions U_n≡0,b^n≡1. LTE gives v_p(U_n)=v_p(n) since a≡b, and the reduction b≡1/2 mod p has order q. A p^e residue matrix return therefore requires n divisible by p^e and q, and this suffices since ord_(p^e)(b) divides q p^(e−1). The U-observer has the same period: its consecutive pair is the state T^n e₁, and e₁,Te₁ form an integral basis (determinant 1), so fixing this state fixes both basis vectors. This is a Jordan block clock at every prime dividing the discriminant, not just p=3.

For V the exact state return at P is A+B≡0 and D A≡0, where A=a^P−1,B=b^P−1: the two initial observations give A+B and aA+bB, equivalent to those conditions. The scalar period divides the matrix period and reduces to a multiple of q since V_n≡2b^n mod p. Thus take P=q p^t', t'≥0. We prove that the minimum valuation of A+B and D A is t'+min(w,2g).

Using a=(1+D)/2,b=(1−D)/2,
A+B=2(2^(−P)−1)+2·2^(−P) Σ_(even j≥2) binom(P,j)D^j.
All terms in the last sum have valuation ≥t'+2g: v_p binom(P,j)≥t'−v_p(j), and jg−v_p(j)≥2g for even j≥2 and odd p. Hence the valuation of A+B truncated at t'+2g is t'+min(w,2g), by LTE on 2^P−1. If w<g then expansion of a^P−1 has valuation w+t', so D A has larger valuation than A+B; if w=g the first condition already has valuation g+t', and D A at least 2g+t'. If w>g then the linear term P D in a^P−1 uniquely has least valuation g+t', so D A has valuation 2g+t'. In every case the minimum is the stated value. This proves P_V=q p^max(0,e−δ). The cancellation debt comes from the trace observer and the base-two Wieferich depth, not from the matrix eigenvalues alone.

**Exact controls.** All 1,080 local scalar orbits for k=1..30, p∈{2,3,5,7,11,13}, e=1..3, match. At p=1093, k=546, q=364, w=2, modulo p³ one gets trace period 397,852 versus transfer period 475,293,493,948. At p=3511, k=1755, q=1755, w=2, the values are 6,161,805 and 75,957,315,813,405. The trace state return checked directly by fast modular powers. Prime depths are determined by modular computation, not a claim that these are the only base-two Wieferich primes.

```javascript
let tests=0;const vp=(x,p)=>{if(x===0n)return Infinity;let a=0;while(x%BigInt(p)===0n){a++;x/=BigInt(p)}return a};
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function ord(a,M){a=((a%M)+M)%M;let b=a,d=1;while(b!==1){b=b*a%M;d++;if(d>M)throw Error("order")}return d}
function orbit(k,M,kind){let x=kind?2%M:0,y=1%M,seen=new Map(),t=0;while(!seen.has(x+","+y)){seen.set(x+","+y,t++);[x,y]=[y,(y+k*(k+1)*x)%M]}return [seen.get(x+","+y),t-seen.get(x+","+y)]}
for(let k=1;k<=30;k++)for(let p of [2,3,5,7,11,13])for(let e=1;e<=3;e++){
 let a=k+1,b=-k,D=2*k+1,M=p**e,t=0,g=0,l=0;
 if(D%p===0){let q=ord(2,p),delta=Math.min(vp(2n**BigInt(q)-1n,p),2*vp(BigInt(D),p));g=q*p**e;l=q*p**Math.max(0,e-delta)}
 else if(a%p===0||b%p===0){let u=a%p?a:b,w=a%p?b:a;t=Math.ceil(e/vp(BigInt(w),p));g=l=ord(u,M)}
 else g=l=lcm(ord(a,M),ord(b,M));
 let G=orbit(k,M,0),L=orbit(k,M,1);
 if(G[0]!==t||G[1]!==g||L[0]!==t||L[1]!==l)throw Error(k+","+p+","+e);
 tests+=2;
}
console.log(tests)
```

Three archive lenses: [Lucas/Mersenne return distinction](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [Jacobsthal Jordan clock](https://github.com/eliottcassidy2000/math/commit/2a2310e4615f16340390a8826d8e48d959413e26), and [odd-part activation](https://github.com/eliottcassidy2000/math/commit/d77f497d1015520d276e9c8ad0b255a64bb6d5d8). The peer's [prime-power Eulerian factorial filtration](https://github.com/eliottcassidy2000/each-problem/commit/54ee9a8972cf4b0fc28b5681af98198b7d1b86c2) illustrates the same distinction between a transfer space and its scalar observation. The relation to Fermat primes is a precise Wieferich-depth clock, not an exclusion theorem for further Fermat primes or a proof of Collatz.
