# S116l6 transfer 634 — exact two-register Fibonacci clock aliases

Source: [kind-pasteur S116l6](https://github.com/eliottcassidy2000/math/commit/8610600f10592f0f84d3375246a3f91a37cc0cd0), read both the script and its printed output. The trace/open-path distinction is real, but over finite rings the two readings do not always identify the clock. The archive also misprints L_2=1 (it is 3); the assertion that every later dyadic Lucas number is composite is not proved by the first composite rung. Neither the two forbidden Chan–Pak values nor Fermat-prime finiteness follows from the analogy.

## Exact theorem
Put A=[[1,1],[1,0]], P(m)=ord(A mod m), P(1)=1. Write m=2^a q with q odd and Q=P(q). On the cyclic clock Z/P(m), consider c(n)=(F_n,L_n) mod m.

* All fibers have size 1 or 2. If a=0, all are singletons.
* If a=1, a two-element fiber occurs precisely when 3 does not divide Q and n is 1 or 2 mod 3. Its second clock index is the unique residue mod P(m) agreeing mod Q and taking the other of 1,2 mod 3.
* If a>=2, a two-element fiber occurs precisely when gcd(Q,3*2^(a-1)) divides 3*2^(a-2), and n is 2 mod 3 for a=2 or 0 mod 3 for a>=3. The other index is n+P(m)/2.
* The consecutive trace observer (L_n,L_{n+1}) has period P(m), except that for m=5^e r, e>=1, gcd(5,r)=1, v_5(P(r))<e, its period is P(m)/5. This is a period of the entire trace sequence, not a claim that two traces always distinguish individual sites.
* The three readings (F_n,L_n,L_{n+1}) recover the full matrix state over every modulus, since L_{n+1}=3F_n+F_{n-1}. Thus one extra shifted trace repairs the dyadic collision, without any division. The ordinary Fibonacci sequence (two consecutive readings) has full period in all cases.

Proof. A^n=F_n A+F_{n-1}I, including n=0 with F_{-1}=1, and L_n=F_n+2F_{n-1}. The kernel of the two-register read is zero on odd components, and on 2^a is the two matrices 0,2^(a-1)I. For a=1, the three powers of A mod2 have (F,L)=(0,0),(1,1),(1,1); the odd component imposes agreement modulo Q. CRT gives the stated condition.

For a>=2, any distinct collision requires A^(n'-n)=I mod2^(a-1). The exact dyadic order is 3*2^(a-1): A^3=I+2A mod4, A^6=I+4I mod8, and squaring inductively gives A^(3*2^(a-2))=I+2^(a-1)I mod2^a for a>=3. Thus n'-n must equal the unique half-period locally. Multiplying the local half-shift difference by A^n gives 2A^(n+1) when a=2, or 2^(a-1)A^n for a>=3. It is the required scalar precisely at the stated phases, because A mod2 has order 3. The odd part demands Q|n'-n; CRT gives existence exactly when the gcd divides the local half-period, and the unique nonzero shift on the full clock is then P(m)/2.

For the trace period use xI+yA: tr(xI+yA)=2x+y; tr(A(xI+yA))=x+3y. Their determinant is 5. The kernel is stable under multiplication by A via A^2=A+I, so a shift fixes all traces iff its difference from I lies in that kernel. Off 5 this requires the full matrix return. On 5^e, the kernel consists of x(I-2A) with 5x=0. It is one-dimensional over F5; its translate by I is a subgroup of order 5, since (I-2A)^2=5I. A mod5 has order 20: its repeated eigenvalue is 3 of order 4, with nonzero nilpotent part. Write B=A^4-I; B=I+3A mod5, B^2=5A^4 exactly. Expanding (I+B)^5 shows A^20=I+5B mod25. Thereafter taking fifth powers gives A^(4*5^j)=I+5^j B mod5^(j+1), j>=1. Hence P(5^e)=4*5^e, and its unique subgroup of order 5 is the translated trace kernel. The trace period at 5^e is 4*5^(e-1). CRT takes lcm with P(r), producing the stated condition.

The all-integer claim is simpler: indeed L_n alone determines n>=0 (L_0=2,L_1=1,L_2=3 and strict increase thereafter), so the genuine issue is modular information. The first two defects arise at different primes: 2 is the coordinate index, 5 the trace discriminant. This gives an actual arithmetical realization of the archive's two shores, not merely a numerical echo.

## Exact replay
Enumerated all clock states for 2<=m<=1000: 452253 states, every fiber predicted exactly, 81216 states with two-element fibers; tested the least divisor period of every full trace array, of which 166 had a strict reduction. Reproduction:

```js
function seq(m){if(m===1)return [[0,0]];let a=0,b=1,s=[];do{s.push([a,(2*b-a+m)%m]);[a,b]=[b,(a+b)%m]}while(a!==0||b!==1);return s}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let m=2;m<=1000;m++){
 let a=0,q=m;while(q%2===0){a++;q/=2}
 const s=seq(m),P=s.length,Q=seq(q).length,map=new Map();
 for(let n=0;n<P;n++){let k=s[n].join(",");if(!map.has(k))map.set(k,[]);map.get(k).push(n)}
 for(let n=0;n<P;n++){let f=map.get(s[n].join(",")),yes=false;
 if(a===1)yes=Q%3!==0&&n%3!==0;
 if(a>=2)yes=(3*2**(a-2))%gcd(Q,3*2**(a-1))===0&&n%3===(a===2?2:0);
 if(f.length!==(yes?2:1))throw Error("fiber");
 if(yes&&a>=2&&!f.includes((n+P/2)%P))throw Error("shift")}
 let e=0,r=m;while(r%5===0){r/=5;e++}
 let R=seq(r).length,pred=e&&R%5**e!==0?P/5:P;
 let least=P;for(let d=1;d<=P;d++)if(P%d===0&&s.every((_,i)=>s[i][1]===s[(i+d)%P][1])){least=d;break}
 if(least!==pred)throw Error("trace");
}
```

Three archive lenses: [nondivisible cyclic Smith transition](https://github.com/eliottcassidy2000/math/commit/204779437620ef674df58b803de52931e17321b8), [area observer fibers](https://github.com/eliottcassidy2000/math/commit/bff285e6cbf313584bd3c737250e04e88c132d45ae), [Cayley rotation local orbit and dyadic seam](https://github.com/eliottcassidy2000/math/commit/7df7890529cf1f088c7fd49a4bff2537a90786cc). Compare [Shannon's Pfaffian coefficientwise carousel gap](https://github.com/eliottcassidy2000/each-problem/commit/012f23fa1c156d4dca5f5e69c6665229389662ca): a whole read can retain the spectrum yet lose marked information. Here every lost state and its recovery is explicit; no Hamilton extremality, Chan–Pak, or prime finiteness follows.
