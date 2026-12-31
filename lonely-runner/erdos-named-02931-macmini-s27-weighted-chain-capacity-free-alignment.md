# Transfer 649 — sharp weighted scale capacity, with simultaneous free-prime alignment

Named archive index 2931, mac-mini:2026-07-03:S27, [actual source including MISTAKE-098](https://github.com/eliottcassidy2000/math/commit/2dce9d454c14d8191f92d600569147bbe01fbfd4). The source retracts its claimed small census for a geometric chain after allowing lcm-product runners. Its suggested equality of first free modulus and first witness is already refuted by [transfer 630](https://github.com/eliottcassidy2000/each-problem/commit/c4598fb4854f8cd7511b2b7979120bb3dc2df9b9). [Gauss's construction](https://github.com/eliottcassidy2000/each-problem/commit/ddcbb15d273549b427e8fff803dd9f67d5e5b079) gives arbitrary separated scales with arbitrary finite further free primes. Here is a sharp asymptotic extension to prescribed unequal LOGARITHMIC height budgets, with a quantitative simultaneous alignment cost.

## Prescribed scales

Fix r>=2, positive reals alpha_1,...,alpha_r, A=sum alpha_i, and 0<delta<1. For each sufficiently large X require r distinct positive speeds with gcd 1 and named bounds

    (1-delta) X^(alpha_i) <= v_i <= X^(alpha_i).

Write q0 for the smallest integer q>=2 that divides none of the speeds. Then the largest achievable q0 is (A+o(1)) log X. If the alpha_i are distinct, successive scale ratios tend to infinity; equal alpha_i permit near-equal runners. Unlike a single top-height bound, the sharp coefficient is the sum of the measured scale exponents.

More generally fix 0<=beta<min alpha_i and any eta>0 less than A-r beta. Put

    gamma_i=alpha_i-beta, G=sum gamma_i, Q=floor((G-eta) log X).

Allow any specified finite set of distinct primes >max(Q,r+1), with product P<=X^beta. Then the speeds can be chosen as above to satisfy both:
- every integer 2<=d<=Q divides some speed;
- v_i=i mod P for all i=1,...,r.

For beta=0 the literal P bound gives P=1. A product with log P=o(log X) can instead use any arbitrarily small fixed positive beta; hence one can combine arbitrarily near-sharp divisibility capacity with a growing bank of free blocked primes of sublogarithmic product cost. For a fixed positive beta the displayed lower tradeoff charges beta to EACH scale slot. It is constructive, not asserted to be the optimal cost for all residue-alignment patterns.

## Proof

Upper bound for q0: every prime less than q0 divides some runner, so theta(q0-1)<=sum log v_i<=A log X. The prime number theorem gives the claimed upper coefficient.

For the lower bound, divide the primes through Q into a small smooth part and large bins. Let L=prod_(p<=sqrt Q) p^floor(log_p Q), so log L=o(Q). Every integer <=Q has at most one prime >sqrt Q, of exponent one. Choose a distinguished index i0 with smallest gamma_i, hence gamma_i0/G<=1/2. Reserve primes >Q/2 whose log mass is gamma_i0 Q/G+o(Q), selecting greedily until this target is reached or all upper-half primes are used. The prime number theorem gives log mass Q/2+o(Q), and the last-prime overshoot is O(log Q). Let s_i0 be their product. A number <=Q divisible by such a reserved prime is the prime itself.

Assign remaining large primes sqrt Q<p<=Q to the other r-1 named bins with respective target log weights gamma_i Q/G+o(Q), summing exactly to the remaining total. This is possible with O_r(log Q) deviations by greedy filling: no bin need overshoot its target by more than the largest item, and total final deficits equal total overshoots. Multiply each of these bin products by L to make s_i. Then every d<=Q divides some s_i, s_i0 is coprime to all other s_i, and

    log s_i <= (gamma_i/G) Q + o(Q)
              = (gamma_i - eta gamma_i/G) log X + o(log X).

Thus for some fixed sigma>0, s_i P<=X^(alpha_i-sigma) for every i. As P is supported above Q, s_i is invertible mod P. We can choose a positive multiplier k_i in the interval [(1-delta)X^(alpha_i)/s_i,X^(alpha_i)/s_i] in the class i/s_i mod P; the number of choices is at least a fixed positive multiple of X^sigma.

To retain gcd1 without assuming primes in a growing progression, first require the multiplier k_i0 coprime to some other seed s_j. Then choose k_j coprime to v_i0=s_i0 k_i0. Both are possible: if n is the divisor bank to be avoided, n is coprime to P (for the second choice v_i0 may share primes with P only if i0 is divisible by one of those primes, impossible since p>r). In an arithmetic progression of T consecutive indices modulo P the count of terms coprime to n is

    T phi(n)/n + O(2^omega(n)),

by inclusion-exclusion with one residue per divisor. Since n<=X^C for fixed C, omega(n)=o(log X) by the factorial lower bound on a product of distinct primes; phi(n)/n>=2^(-omega(n)). Thus polynomially many candidates beat the error. The two chosen speeds are coprime, and subsequent slots may take any admissible multiplier avoiding the finitely many previous speeds. Distinctness, scale bounds, and residues all hold.

Take beta=0, let eta decrease to zero to prove the sharp capacity statement. For nonempty P, every prescribed prime p is free, because residues 1..r are nonzero. Nevertheless no numerator at p can be lonely at clearance 1/(r+1). The consecutive bank {1,...,r} has this maximum and equality requires that the r+1 points 0,t,...,rt are equally spaced: otherwise some consecutive circular gap is <1/(r+1), giving a smaller marked difference. Thus equality is possible only at a primitive time with denominator r+1, not at a prime p>r+1. The new speeds have identical phases mod each prescribed p. This demonstrates the actual extra alignment on top of a nearly saturated divisibility bank. It is not an unconditional upper bound on the first actual witness denominator.

## Literal finite check

For Q in {60,100,200,500,1000,2000} use 13 weights 1,...,13 and the three next primes. The following padded integer construction makes each speed within 1/1000 of a prescribed power-of-ten scale, verifies coprimality, all q<=Q and all numerators at the three named free primes. The bin selection uses numerical logs only as a heuristic; exact divisibilities, residue tests and height comparisons are the certificate. 15,612 modulus/numerator checks passed (plus scale and gcd checks). The scale parameters are 15,16,18,19,23,30; maximum decimal sizes 195,208,234,247,299,390.

```js
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const primes=N=>{let a=new Uint8Array(N+1),out=[];for(let p=2;p<=N;p++)if(!a[p]){out.push(p);for(let j=p*p;j<=N;j+=p)a[j]=1}return out};
const log=x=>{let t=x.toString(),k=Math.min(15,t.length);return Math.log(Number(t.slice(0,k)))+(t.length-k)*Math.log(10)};
const mod=(a,p)=>(a%p+p)%p;
const inv=(a,p)=>{let b=p,x=1n,y=0n;while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y]}if(a!==1n)throw Error("inv");return mod(x,p)};
let tests=0,out=[];
for(let Q of [60,100,200,500,1000,2000]){
 const r=13,ps=primes(2*Q),P=ps.filter(p=>p>Q).slice(0,3).reduce((a,b)=>a*BigInt(b),1n);
 let L=1n;for(let p of ps.filter(p=>p*p<=Q)){let a=p;while(a*p<=Q)a*=p;L*=BigInt(a)}
 let S=[1n,...Array(r-1).fill(L)],theta=ps.filter(p=>p<=Q).reduce((a,p)=>a+Math.log(p),0),used=new Set();
 for(let p of ps.filter(p=>p>Q/2&&p<=Q)){if(log(S[0])>=theta/91)break;S[0]*=BigInt(p);used.add(p)}
 for(let p of ps.filter(p=>p*p>Q&&p<=Q&&!used.has(p))){let k=1;for(let j=2;j<r;j++)if(log(S[j])/(j+1)<log(S[k])/(k+1))k=j;S[k]*=BigInt(p)}
 let t=1;while(S.some((s,i)=>10n**BigInt(t*(i+1))<100000000n*s*P))t++;
 let V=[];
 for(let i=0;i<r;i++){let T=10n**BigInt(t*(i+1)),z=mod(BigInt(i+1)*inv(S[i],P),P),k=T/S[i];k-=mod(k-z,P);let n=i===0?S[1]:i===1?V[0]:1n;
 while(gcd(k,n)!==1n)k-=P;
 let v=S[i]*k;if(1000n*v<999n*T||v>T||mod(v,P)!==BigInt(i+1))throw Error("scale/congruence");V.push(v)}
 if(V.reduce(gcd)!==1n||V[0]*10n>=V[1])throw Error("gcd/chain");
 for(let q=2;q<=Q;q++){if(!V.some(v=>v%BigInt(q)===0n))throw Error("divisor");tests++}
 for(let q of ps.filter(p=>p>Q).slice(0,3))for(let a=1;a<q;a++){if(V.every(v=>14*Math.min(Number(v%BigInt(q))*a%q,q-Number(v%BigInt(q))*a%q)>=q))throw Error("free alignment");tests++}
 out.push({Q,t,digits:V.at(-1).toString().length,free:ps.filter(p=>p>Q).slice(0,3)})
}
if(tests!==15612)throw Error('ledger'); console.log(out);
```

Three actual archive lenses: [bounded ownership of prime divisors](https://github.com/eliottcassidy2000/math/commit/7012d22dc60ca2ad936d6d006f6cd8ab4219d399) separates assigned primes from shared cores; [d4 trace-order ownership](https://github.com/eliottcassidy2000/math/commit/1f20f2058ab3cf5f51627e93cf104a691e1cd623) distinguishes the named local phase from a marginal period; [logarithmic bin information loss](https://github.com/eliottcassidy2000/math/commit/ae260fbf9416924aeff9c3146d3e3681f6b751ad) prices local multiplicity across a fixed total log budget. The comparator is Gauss's discrete separated-chain alignment, and transfer630 supplies the equal-height special case. This precise scale-sensitive theorem corrects the archived qualitative scale-independence language: unboundedness survives scale separation, but the coefficient depends on the actual logarithmic scale slots.
