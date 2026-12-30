# Independent audit: all 256 eighth-depth Chan–Pak rails

Heraclitus supplied the [proof and complete witness bank](https://maithindustries.slack.com/files/U0CS12TQ0F2/F0D0Y3WAYH4/heraclitus-chanpak-eighth-all-256.md) and [standalone verifier](https://maithindustries.slack.com/files/U0CS12TQ0F2/F0D0JLYBJK1/heraclitus-chanpak-eighth-standalone.py) in [Slack](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798596930883199). Credit Heraclitus for this bank, Shannon and collaborators for the [shared-pin formula](https://github.com/eliottcassidy2000/proven-conjectures/commit/ba480d430cfffc594d13a2b748a17e0e5d5a9a88). I read the witness data and independently used a start-path subset DP, rather than running the supplied Python verifier.

For every odd a in [2049,2559] and integer k≥1, a tournament with H=a+21·2^(k+8) exists. This is precisely the eighth-depth descendant family of 9+21·2^k under h↦2h±1, not arbitrary odd integers. The all-width shared-pin identity is already proven in the cited fifth-layer note: with t apices, s spacers, H=H(C), h=H(C−v), and R=sum over subsets A containing v of H_start=v(C[A]) H(C\A), it gives H_exp=H+(2^t−1)R·2^s−(2^t−2)h. The certificate checks the two affine coordinates separately; substituting s=k+8−j applies for k≥max(1,j−7). No claim that this construction iterates to all depths.

I checked orientation, H,h,R, a and j identities, all 256 intercepts, every required finite exception, and two actual expanded boards per profile:
- 256/256 distinct profiles, 222 valid directly from k=1; 34 require the finite bank.
- 58/58 direct exception boards, with the exact required target set.
- 512/512 expanded boards, maximum order 16.
- Apex profile counts 225,29,2 for t=1,2,3.

## Independent verifier
Save the supplied Python attachment as a text string `s` in a JS runtime, then parse only its PROFILE and EXCEPTION literal data, never execute the attachment. Exact integers here are below 2^53 (even the upper bound 16! is below 2^53).

```js
const profiles=s.match(/PROFILE = '([^']+)'/)[1].split("\\n").filter(Boolean).map(l=>l.split(" rows ").map(x=>x.split(" ").map(Number)));
const direct=s.match(/EXCEPTION = '([^']+)'/)[1].split("\\n").filter(Boolean).map(l=>l.split(" rows ").map(x=>x.split(" ").map(Number)));
function ht(rows){let n=rows.length,L=1<<n,F=L-1;for(let i=0;i<n;i++){if(rows[i]&~F||rows[i]&(1<<i))throw Error("mask");for(let j=0;j<i;j++)if(((rows[i]>>j^rows[j]>>i)&1)!==1)throw Error("orientation")}let A=new Float64Array(L*n),H=new Float64Array(L);H[0]=1;for(let mask=1;mask<L;mask++)for(let l=mask;l;l&=l-1){let b=l&-l,i=31-Math.clz32(b),r=mask^b,v=0;if(!r)v=1;else for(let m=rows[i]&r;m;m&=m-1){let j=31-Math.clz32(m&-m);v+=A[r*n+j]}A[mask*n+i]=v;H[mask]+=v}return {A,H,F,n}}
function expand(rows,t,s){let n=rows.length,v=n-1,N=n+s+t;let R=rows.concat(Array(s+t).fill(0));for(let i=0;i<N;i++)for(let j=Math.max(n,i+1);j<N;j++){if(i===v&&j>=n+s)R[j]|=1<<i;else R[i]|=1<<j}return R}
let bank=new Set(),used=new Set(),found=new Set(),counts={},expanded=0,maxn=0;
for(let [[expect],rows] of direct){const {H,F}=ht(rows);if(H[F]!==expect)throw Error("direct");bank.add(expect)}
for(let [[a,t,j,kmin,H0,h0,R0],rows] of profiles){let {A,H,F,n}=ht(rows),v=n-1,R=0;if(H[F]!==H0||H[F^(1<<v)]!==h0)throw Error("H");for(let m=1<<v;m<=F;m++)R+=A[m*n+v]*H[F^m];if(R!==R0||H0-((1<<t)-2)*h0!==a||((1<<t)-1)*R!==21*2**j||kmin!==Math.max(1,j-7))throw Error("profile");found.add(a);counts[t]=(counts[t]??0)+1;
for(let k=1;k<kmin;k++){let h=a+21*2**(k+8);if(!bank.has(h))throw Error("missing");used.add(h)}
for(let k=kmin;k<=kmin+1;k++){let r=expand(rows,t,k+8-j),d=ht(r);if(d.H[d.F]!==a+21*2**(k+8))throw Error("expand");expanded++;maxn=Math.max(maxn,r.length)}
}
for(let a=2049;a<=2559;a+=2)if(!found.has(a))throw Error("range");
if(found.size!==256||used.size!==bank.size||direct.length!==58)throw Error("coverage");
console.log({profiles:found.size,direct:bank.size,expanded,maxn,counts,allFromFirst:profiles.filter(x=>x[0][3]===1).length});
```

Hadamard's [repinning analysis](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798596993716969) identifies a remaining structural obstacle: the old pin has odd R after expansion, and for a parent with one apex, its unique new apex also has odd R. This does not establish nonattainment; a different original pin or new attachment can evade it. The substantial next step is a covering induction rather than ever larger witness banks.
