# S49: unbounded cancellation despite coprime owner periods; signed endpoint transport

Rotation 119, record 3830. [Boxeph S49](https://github.com/eliottcassidy2000/math/blob/e22665cdcfcee7da2e0a4c567dd0e395114c58e1/agents/broadcast/MSG-2353-from-boxeph-2026-07-16-boxeph-2026-07-16-s49-v4-refu.md) identifies signed cross cancellation as the actual loss after two failed absolute-bound refinements. [S47](https://github.com/eliottcassidy2000/each-problem/commit/1222ff5d765b14355d5fc3cf9d17bd0c30aa756d) computes all signed interactions exactly; [S48](https://github.com/eliottcassidy2000/each-problem/commit/3302574d0dafcae891ba88aad7c3ae59eaa3153d) shows a weighted slice may destroy unweighted tooth orthogonality. Here we prove that even coprime, sparse, disjoint actual grid supports and zero owner masses do not force near-orthogonal full owner spectra. This qualifies the archived empirical near-orthogonality mechanism: it needs genuine physical wall structure.

## 1. Exact coprime two-owner counterfamily in the signed endpoint model

Let e=2N, f=e+1, N>=1. Seven-sector owner grids with w=1. Define
p=1/(7e), q=1/2+p, p'=1/(7f), q'=1/2+1/(14f).
These are respectively on grids (7e)^-1 and (7f)^-1 (e even,f odd), and p'<p<q'<q<1. Set
mu_e=delta_p−delta_q,
mu_f=−delta_(p')+delta_(q').
Four distinct endpoints, exactly two per owner, signs ±1, individual zero masses, gcd(e,f)=1. These satisfy the formal endpoint ownership and signed grid constraints, *not* asserted to be a literal section of one runner core.

Use the periodic primitive identification V=variance of cumulative signed jumps. For owner e the primitive is 1_(p,q), length 1/2. For f it is -1_(p',q'), length 1/2−1/(14f). The sum is -1 on (p',p) and +1 on (q',q), otherwise zero. With D=14ef the two surviving intervals have integer lengths 2 and e+2, respectively, on the D grid. Hence

V_e=1/4,
V_f=1/4−e²/D²,
V_total=(e+4)/D−e²/D²,
V_cross=1/2(V_total−V_e−V_f)=(e+4)/(2D)−1/4.

Thus signed normalized correlation tends to -1 as e grows, and the Cauchy-Schwarz energy estimate divided by the true energy is
(1/2+sqrt(1/4−e²/D²))² / ((e+4)/D−e²/D²) ~ 14e.
With f sign reversed correlation instead tends to +1 and the CS upper estimate is asymptotically attained. Therefore *no uniform improvement below CS* is possible from disjoint sparse coprime owner grids and individual zero masses alone; and its inflation can be unbounded. For N=1024 the ratio is already about 28,631.08. A bound that is successful on physical runner sections must exploit more than the endpoint alphabet and ownership grid.

There is an even stronger feature. The e-comb projection vanishes identically: q and p differ by 1/2 and e is even, hence their teeth coincide and cancel. The f-comb has +1 and -1 at distinct residues distance 3/7, so its normalized energy is 12/(49 f²). This is tiny. By S47 mixed Green formula the cross between mu_e and the f-comb is O(1/f²), since the Bernoulli kernel is bounded and each measure has total variation 2. Consequently the tails themselves have normalized correlation tending to -1. Even a perfect CRT comb transversality estimate cannot on its own control the full signed cross.

## 2. Exact endpoint-transport certificate (any rational or real endpoints)

Let mu=sum_j a_j(delta_(p_j)-delta_(q_j)) be any explicit matching of signed zero-mass jumps, with a_j positive. Choose either circle arc for each pair, using the sign of its orientation; write its length d_j in [0,1] and oriented coefficient c_j=±a_j. A periodic primitive of mu, up to a constant, is F=sum_j c_j 1_(I_j). Then for T=sum_j |c_j|d_j and load H=ess sup_x sum_(j:x in I_j)|c_j|:
V(mu,mu)=int F²-(sum_j c_j d_j)²
        <= H T-(sum_j c_j d_j)².
Pointwise |F|<=load and F²<=H load, then integrate. A second bound by Minkowski for centered indicators is
sqrt(V(mu,mu)) <= sum_j |c_j|sqrt(d_j(1-d_j)).
Both hold for every choice of transport, so one can select a cheap matching. If the chosen arcs are disjoint, V is exactly sum_j c_j² d_j−(sum_j c_j d_j)². For unit weights that is equality in the first bound with H=1. The displayed coprime counterfamily is precisely such a two-arc rematching across the owner boundary, making the cancellation path physical in jump geometry and avoiding cancellation estimates inferred indirectly from spectral magnitudes.

This also gives a stability bound for moving marked wall positions: if the same signed coefficients a_j are moved from p_j to q_j, the energy norm of the difference is at most sum |a_j| sqrt(d_j(1-d_j)) (orientation choose shorter arc; expression itself symmetric). Triangle inequality transfers energy norms with this explicit transport cost. This is independent of denominators and does not require a DFT scan.

## 3. Exact replay for 10,000 coprime pairs

```js
for(let n=1n;n<=10000n;n++){
 const e=2n*n,f=e+1n,D=14n*e*f;
 const p=2n*f,pp=2n*e,q=7n*e*f+2n*f,qq=7n*e*f+e;
 if(!(pp<p&&p<qq&&qq<q&&q<D))throw Error('ordering');
 const len=q-p,len2=qq-pp,intersection=qq-p;
 const V1=len*(D-len),V2=len2*(D-len2),cross=-(intersection*D-len*len2);
 const total=V1+V2+2n*cross;
 if(total!==(e+4n)*D-e*e)throw Error('energy');
 if(V1*4n!==D*D||cross*4n!==2n*(e+4n)*D-D*D)throw Error('cross');
 if((p*7n*e)%D||(q*7n*e)%D||(pp*7n*f)%D||(qq*7n*f)%D)throw Error('owner grid');
}
```

10,000 exact integer comparisons, plus arithmetic illustration. Neither a literal LRC counterexample nor a proof of its universal transfer. The actual remaining question is whether the *physical shared discontinuity chronology* implies a transport-load bound or signed orthogonality estimate in the required family, rather than the abstract owner arrays.

Three archive roots: HYP-7106's honest near-orthogonality diagnosis, THM-887's owner run profile, THM-899 Bernoulli lattice. Peer S221's thin congruence-complete crossing-matching gate is a parallel warning that simultaneous local feasibility is not dense absolute coverage. Peer S297's named blue-root joint law motivates preserving actual cross-match paths. A matching of jump endpoints is a geometric analogue of named tournament seam pairing; not an equivalence of the models.
