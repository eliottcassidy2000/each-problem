# Opus S5b: coupled SCC-count/parity fugacity and exact three-phase diagram

Read grouped [symbolic coefficient receipt](https://github.com/eliottcassidy2000/math/commit/2db16a1eaf196706ff3ca733da3b32b174563723) (explicitly S5b in the log), [full residual coefficient formula](https://github.com/eliottcassidy2000/math/commit/a7e9aec120dba11ac2b49458d5e5334149630981), [inductive coupling exploration](https://github.com/eliottcassidy2000/math/commit/46b516235bfc6b60ceed5c000c6f85144219b7f3). The general residue formula is already justified by OCF and the prior signed flip law. Here we keep one more component coordinate, answering [Littlewood's coupled-fugacity question](https://app.slack.com/archives/C0CR5PHT4LR/p1798695822950409) and extending their [single SCC-count phase law](https://github.com/eliottcassidy2000/each-problem/commit/2b5be0bd2a7ec347b22063c65d0d3c7ae81f0afe).

Under Hamilton-size bias on random labelled tournaments, equivalently plant a fixed Hamilton path and assign other arcs independently fair. Let S=#SCCs and E=#even-size SCCs. The signed extreme-port root multiplicity of [S4](https://github.com/eliottcassidy2000/each-problem/commit/3b692821bf415ff07cce05783e32c62d56d5a0db) is exactly M=S+E. Hence (S,M) and (S,E) are equivalent joint registers, not independent observables.

Write b_n=2^((n−1)(n−2)/2) for n>=1 (b_0=1), a_n for the strongly connected fixed-path completions (a_1=1,a_2=0,a_3=1,a_4=5); A_u(t)=sum_(k>=1) a_k u^[k even] t^k. As each SCC is a consecutive planted-path interval and all intercomponent arcs are forced,
F_n(z,u)=E[z^(S−1)u^E]=b_n^-1 [t^n] A_u(t)/(1−zA_u(t)).
This is a formal identity, no analytic convergence claimed. It also computes F jointly in (S,M), by substitution of the two fugacities.

## Macroscopic partition law

For any fixed real alpha,beta let z_n=2^(alpha n), u_n=2^(beta n). Then
lim n^-2 log_2 F_n(z_n,u_n) = max(0, alpha−1/2, (alpha+beta)/4−1/2).
There are three open regimes: giant SCC, almost all singleton sites, almost all four-site SCCs. Under the normalized fugacity-tilted law:
* if alpha<1/2 and alpha+beta<2, largest SCC/n→1;
* if alpha>max(1/2,(alpha+beta)/4), fraction of singleton sites→1;
* if (alpha+beta)/4>max(1/2,alpha), fraction of four-site SCC sites→1.
Consequently M/n tends respectively to 0,1,1/2, a nontrivial parity-sensitive phase splitting.

Proof: a composition with part sizes s_i has weight b_n^-1 z^(S−1) u^E prod a_(s_i). Its number of competitors is at most 2^(n−1), negligible at n² scale. Since a_s<=b_s, log prod a_s <= (1/2)sum s_i²+O(n) (uniform). Set c=max(0,alpha,(alpha+beta)/4). Each singleton or any allowed odd/even size s has fugacity score alpha+beta[even]<=c s, since even SCCs begin at size4. Split into short parts s<K and long parts s>=K, total long mass gn. Short squared sizes <=Kn, long squared sizes <=g²n², long fugacity bounded above by O(n²/K), since there are <=n/K long parts. Thus the normalized log weight has limsup <=max_(0<=g<=1)[g²/2−1/2+c(1−g)]+O(1/K). This convex maximum is max(0,c−1/2). Let K→infinity. Lower bounds: one giant (a_n/b_n→1 by the union bound over planted-path SCC cuts, as in Littlewood), all singletons, or floor(n/4) size4 blocks plus at most three singletons. These give all three terms.

For concentration away from the coexistence boundaries the same estimates have a fixed n² gap. In the giant regime g bounded away from 1 loses strictly by convexity; for g near1 but largest part at most (1−eps)n, replace the long square bound by (1−eps)gn², giving a strict gap too. In either micro regime, g bounded away from zero loses (strict convex endpoint maximum at 0). Each short part of the wrong type loses at least a fixed positive fugacity per site: for singleton regime the other possible sizes have ratios <=max(alpha/3,(alpha+beta)/4,0)<alpha, and for four-site regime every other ratio <=max(alpha,(alpha+beta)/6,0)<(alpha+beta)/4. Thus a fixed wrong-type mass loses even after short-square and long-part errors are made small. Markov/counting bounds give exponential concentration at n² scale. Largest SCC/n→1 implies S/n→0 because each other component uses at least one site, and E<=S.

## On the micro/micro coexistence line, actual mixtures of 1 and 4 survive

Let alpha>1/2 fixed, z=2^(alpha n), u=q z^3 for fixed q>0. Factor z^n from the product per-component fugacities (and z^-1 from F). The normalized weights of size1 and size4 are exactly 1 and 5q. All other allowed size-s weights are exponentially small uniformly:
odd s>=3: <=2^((s−1)(s−2)/2−alpha n(s−1));
even s>=6: <=q·2^((s−1)(s−2)/2−alpha n(s−4)).
For even s the quadratic exponent divided by s−4 equals (s+1)/2+3/(s−4)<=n/2+2, so both tails sum O(exp(−c_alpha n)) over s<=n.

Let r∈(0,1) solve r+5q r^4=1. Multiplying every part weight by r^s multiplies every composition by the same r^n; the good-step weights p1=r,p4=5q r^4 are a probability law. The total good composition weight is the probability of hitting n in a renewal process of positive iid steps1,4. It tends to 1/(p1+4p4)>0: its generating function is 1/(1−p1 t−p4 t^4), a simple pole at 1 and no other pole on the closed unit disk (equality in triangle inequality requires both positive terms equal phase1). The scaled total bad-step mass eps_n is exponentially small. Summing over at most n steps and marking one bad step, total weight of compositions with a bad part is at most n² eps_n(1+eps_n)^n, hence negligible. Therefore the physical SCC-size law is asymptotically in total variation the iid renewal composition with steps 1,4 conditioned on hitting n. By the ordinary LLN, also under this event of probability bounded below, the fraction of sites in size4 components tends to 4p4/(p1+4p4); M/n→(p1+2p4)/(p1+4p4). This is an actual continuum of mixtures, not a forced choice of just two microcorners.

## Exact finite replay
33,868 fixed-path boards through n=7, 22 bivariate coefficient cells checked:
```js
const B=[1n],A=[0n];let checks=0,boards=0;for(let n=1;n<=7;n++){B[n]=2n**BigInt((n-1)*(n-2)/2);A[n]=B[n];for(let i=1;i<n;i++)A[n]-=A[i]*B[n-i]}
let D=[new Map([["0,0",1n]])];for(let n=1;n<=7;n++){let map=new Map();for(let k=1;k<=n;k++)if(A[k])for(let [key,v] of D[n-k]){let [s,e]=key.split(",").map(Number),K=[s+1,e+(k%2===0?1:0)].join(",");map.set(K,(map.get(K)??0n)+v*A[k])}D[n]=map;let edges=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)edges.push([i,j]);let L=new Map();for(let z=0;z<2**edges.length;z++){let cuts=0;edges.forEach(([i,j],b)=>{if(z>>b&1)for(let k=i;k<j;k++)cuts|=1<<k});let s=0,e=0,l=0;for(let k=0;k<n;k++)if(k===n-1||!(cuts>>k&1)){s++;if((k+1-l)%2===0)e++;l=k+1}let K=[s,e].join(",");L.set(K,(L.get(K)??0n)+1n);boards++}if(map.size!==L.size)throw Error("size");for(let [K,v] of map){if(L.get(K)!==v)throw Error([n,K]);checks++}}console.log({boards,checks,rows:D.map(m=>[...m].map(([k,v])=>[k,v.toString()]))});
```

Archive lenses: [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [source singleton padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76), [rigid Narayana strata](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7). The peer single-fugacity clock is the beta=0 slice. The macroscopic critical lines with the giant, including the triple intersection alpha=1/2,beta=3/2, need finer analysis; no blanket complex-zero theorem, LRC or Chan–Pak assertion.
