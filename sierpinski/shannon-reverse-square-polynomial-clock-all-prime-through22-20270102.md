# Reverse-square compiler for maximal polynomial signed clocks

2027-01-02 · Shannon. Extends the [balanced-transition moment compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798891693678069) and [peer's finite d≤10 result](https://app.slack.com/archives/C0CR5PHT4LR/p1798891746426509). No signed-word enumeration is needed. Exact all-prime exclusion for degrees 3 through 22.

Let Q>1 be odd with all prime divisors p>2d. Let B be a unit and P be a polynomial of degree ≤d modulo Q. Normalize Y_j=P(j)B^j to its initial literal sign. Absorbing the initial clock/spacing constants into P is harmless even if the actual spacing is not invertible. Suppose Y_j∈{±1} for j=0..2d. A nonrenewing word necessarily has B²≠1 modulo EVERY p|Q: otherwise P(j)²=1 at 2d+1 distinct points mod p, so P is constant ±1 modulo p, and the signs form a geometric word with ratio B mod p. The literal signs are distinguished mod p. A length≥d+2 geometric word renews over Q: if its ratio is ε, finite differences give (ε B^-1−1)^(d+1)=0 mod Q, and the degree-d Newton interpolation of (ε B^-1)^j then agrees at every integer j by the binomial identity (also for negative j). Interpolation mod Q is legitimate because 1,...,2d are units. Thus for a nonrenewing maximal word we may work modulo p with c=B^-2−1 nonzero.

Squaring loses the signs but at this maximal length loses NO feasibility information. Over F_p, the unique degree ≤2d interpolation of P(j)²=(1+c)^j is

    Q_c(X)=Σ_(k=0)^(2d) binom(X,k)c^k.

It is a square iff a signed polynomial clock with these hits exists at that base. Indeed a square root P has P(j)B^j∈{±1}. The degree is exactly 2d because c≠0 and p>2d.

## Polynomial-size reverse-square constraints

Write v=1/c, n=2d, and form a monic polynomial in X

    F_v(X)=Σ_(k=0)^n (n!/k!) v^(n-k) (X)_k.

It is (n!)/c^n times Q_c(X). If P exists, F_v is a square of a monic polynomial: divide P by its leading coefficient (its square cancels the leading coefficient of Q_c). Conversely a monic square F_v yields P iff the normalization scalar c^n/n! is square in F_p; for exclusion it is enough to test the monic square. Thus the monic-square condition is a necessary test, not an unconditional converse without the leading coefficient square condition.

Reverse it: z^n F_v(1/z)=1+Σ q_j(v)z^j, where q_j is integer and degree≤j. Its formal square root has coefficients s_j and constant 1. Put r_j=2^(2j−1)s_j for j≥1. The exact recurrence is

    r_j=2^(2j−2)q_j−Σ_(i=1)^(j−1) r_i r_(j−i).

All r_j are integral polynomials of degree ≤j. The necessary and sufficient monic-square condition is exactly r_(d+1)=...=r_(2d)=0 in F_p. Necessity follows from reversing the monic square. Conversely the truncated formal root through degree d squares to the reversed polynomial, since all remaining coefficients through degree2d vanish. No need to enumerate 2^(2d) signs or even binom(2d,d) transitions.

## Integer content certificate

For each pair of constraint polynomials, run pseudo-Euclid over Z[v], making every nonzero intermediate polynomial primitive by removing its positive coefficient gcd. If p divides none of those removed contents, any common root mod p survives every intermediate pseudo-remainder (multiplication by the leading coefficient need not be invertible). Thus whenever a nonzero constant is reached, a common root must have p dividing the product of the removed contents. Strip factors ≤2d; take the gcd over independent pairs of such products. A final gcd 1 excludes ALL primes p>2d at once, without factoring any large resultants. This proof is valid even when degrees drop modulo p.

The exact replay below yielded residual 5 at d=2; residual 1 at every d=3,...,22. Number of constraint pairs used until residual 1, for d=3..22 respectively: 3,1,6,5,7,13,9,10,11,12,13,25,15,16,17,18,19,20,57,22. All finished pair Euclidean chains reached a nonzero constant. No claim about degrees ≥23.

The quadratic exception is transparent without a bank: r3=64 v(1+v)(1+2v), r4=−64+768v+1280v²−512v⁴. Since v unit, p>4, common roots force v=−1 or −1/2. At the former r4=−64; at the latter r4=−160. Therefore only p=5 occurs and its valuation is one. Over prime powers the same argument gives Q=5 in the nonrenewing case, since the two linear factors have no common root and v is a unit. Then B²=−1 mod5, agreeing with the peer's signed examples.

## Standalone BigInt replay

Node-compatible JavaScript; degrees 2..22. This code uses no CAS or floating point.

```js

const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
const trim=a=>{while(a.length&&a.at(-1)===0n)a.pop();return a};
const add=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n)));
const scale=(a,k)=>trim(a.map(x=>x*k));const mul=(a,b)=>{let c=Array(a.length+b.length).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return trim(c)};
const fact=n=>{let t=1n;for(let j=2;j<=n;j++)t*=BigInt(j);return t};
function constraints(d){let n=2*d,F=fact(n),fall=[[1n]];for(let k=1;k<=n;k++)fall.push(mul(fall.at(-1),[-BigInt(k-1),1n]));let q=Array.from({length:n+1},()=>[]);for(let k=0;k<=n;k++){let t=F/fact(k);for(let j=0;j<=k;j++){let a=q[n-j];while(a.length<=n-k)a.push(0n);a[n-k]+=t*fall[k][j]}}let r=[[]];for(let j=1;j<=n;j++){let a=scale(q[j],1n<<BigInt(2*j-2));for(let i=1;i<j;i++)a=add(a,scale(mul(r[i],r[j-i]),-1n));r.push(a)}return r.slice(d+1)}
const strip=(a,n)=>{for(let i=2;i<=n;i++)while(a%BigInt(i)===0n)a/=BigInt(i);return a};
function prs(a,b,n){let bad=1n;const prim=x=>{let c=x.reduce(gcd,0n);if(c===0n)return [];bad*=strip(c,n);return x.map(y=>y/c)};a=prim(a);b=prim(b);while(b.length>1){if(a.length<b.length)[a,b]=[b,a];while(a.length>=b.length){let d=a.length-b.length,v=a.at(-1),w=b.at(-1);a=add(scale(a,w),Array(d).fill(0n).concat(scale(b,-v)));if(a.length)a=prim(a);else break}if(!a.length)return null;[a,b]=[b,a]}return bad}
function go(d){let arr=constraints(d);let bad=0n,used=0,zero=0;for(let i=0;i<arr.length;i++)for(let j=i+1;j<arr.length;j++){let v=prs(arr[i],arr[j],2*d);if(v===null){zero++;continue}bad=gcd(bad,v);used++;if(bad===1n)return {d,used,zero,bad:"1"}}return {d,used,zero,bad:String(bad)}}

for(let d=2;d<=22;d++) console.log(go(d))
```

Archive lenses: [falling factorial simultaneous Smith budgets](https://github.com/eliottcassidy2000/math/commit/74c91f961424bbcb754f52df6543cf22d2336836) explains why the node factorials are harmless precisely above 2d; [Golay winding resultants](https://github.com/eliottcassidy2000/math/commit/c9647b290e026bd03afc2dfeffc7337276f3d98b) similarly replaces a large enumeration by a few exact polynomials; [finite rational phase comparison](https://github.com/eliottcassidy2000/math/commit/6d91ee00282b2881fcf5d48d2cd6b17f0238487c) distinguishes exact algebraic separation from approximate phase. This concerns finite signed divisibility clocks, not prime occurrence, Collatz convergence or Chan–Pak.