# S86g2: exact multi-anchor cover and two nonnegative witness slack terms

Source pass: archive [S86g2](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49997-L50064), actual [LRCP0Concrete](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCP0Concrete.lean), [LRCDenseCovers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCDenseCovers.lean), [LRCEventMeasureBridge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCEventMeasureBridge.lean), and the named wrapper declarations in [LRCWitnessPartA](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCWitnessPartA.lean). The source gives a conditional p0-to-finite-witness bridge. This is a mathematical extension, not a new Lean replay or universal LRC proof.

Let q>=2, h=1/q, and E finite nonempty integer offsets containing 0. Write S(x)={frac(ex):e in E}. Let D be all gaps <=h, G=D^c, and C_a the anchored cover event p0(E-a), i.e. all q sectors [j/q,(j+1)/q) contain phases from S(x)-frac(ax). Sector 0 is automatic. Let B=safeSet(P) as in the source for q=7 (distance to integers >=1/14 for each p in P).

**Exact all-anchor identity.** D = intersection_{a in E} C_a pointwise. The forward inclusion follows by the source argument at every anchor. For the converse, if a circular gap g>h ends at phase b, take one label a realizing b. The last sector [1-h,1) relative to b is empty. Thus even at equality g=h no false failure arises: its left endpoint is included. In particular p0 can be replaced by min_a mu(C_a), or any finite joint intersection, without changing G, B, or the physical offsets. The witness inequality is strengthened to an exact identity for arbitrary anchor subbank A with C=intersection_{a in A} C_a:

    mu(B intersect G) = mu(B) - mu(C)
                        + mu(C intersect B^c)
                        + mu(B intersect (C minus D)).

Both omitted terms are nonnegative and literal events; the last vanishes for the full anchor bank but the first need not. If C is a single anchor, this is an exact decomposition of the source's two losses. No independence of retained and large branches or common cap is asserted.

**Finite origin grids.** For a fixed phase set, permit any origin y modulo h, not necessarily a named phase. A grid cell is empty precisely when its start lies in (a,b-h] for some lifted circular gap (a,b) of length g>h. Project those surplus intervals onto the circle of length h. The union is exactly the failed full-grid-origin set. Its length is between min(h,max_i (g_i-h)+) and min(h,sum_i(g_i-h)+); unlike total surplus the projected intervals can overlap. For k equally spaced grid origins in this quotient circle, if every origin covers, each gap is strictly less than h+h/k: any surplus interval of length >=h/k contains a grid origin (one endpoint is included). This is a purely geometric certificate for approximate density, not conversion of finite grid origins to actual runner times.

**Exactly q distinct phases.** Write the cyclic ordered points s_0,...,s_{q-1}, define delta_j=s_j-jh, extend periodically. Anchor i covers iff 0<=delta_j-delta_i<h for all j, by the order of the q points in the q sectors, including wrap. Thus it must minimize delta and the range must be <h. For q distinct integer offsets, equality of two distinct deltas requires (e-e')x congruent to a multiple of h, a finite set on one period. Hence the q anchored cover events are pairwise disjoint almost everywhere, though their union need not fill the circle. Full density itself has measure zero. This sharp q-phase statement is distinct from the source's trivial fewer-than-q pigeonhole.

## Exact example and replay

Take E={0,1,...,7}, P={1,3,5,7,9,11}, q=7. This is a concrete offset/retained event bank with 14 total labels including anchor; it is not claimed to be the shape of any given velocity vector in the source skeleton. Common denominator 97020. The original single-anchor bound is NEGATIVE: B=31616/97020, p0=31746/97020. Actual witness=27788/97020. The two exact slack terms are 20506/97020 and 7412/97020. Reanchoring alone gives the strict lower bound (31616-11781)/97020, by anchor 2 or 5. The full dense mass is 5808/97020, whereas dense restricted to B is 3828/97020. This explains exactly where the cap method can fail while the physical gap margin remains positive.

Independent exact rational cell replay on all 386 anchored subsets E of [0,10] of size >=7, P={1,2,3}, yielded 78932 positive-length cells and checked the full-anchor equality and both-loss identity on every shape; also checked the example and AP7--AP12. Cells cut at every j/(7|a-b|) and safe-wall endpoint (14j+1 or 13)/(14p). Midpoint comparison is integral; these walls include all phase collisions and gap thresholds.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a, lcm=(a,b)=>a/gcd(a,b)*b;
function census(E,P){let q=7,L=1,Dif=[...new Set(E.flatMap(a=>E.map(b=>Math.abs(b-a))).filter(Boolean))];for(let d of Dif)L=lcm(L,7*d);for(let p of P)L=lcm(L,14*p);let K=new Set([0,L]);for(let d of Dif)for(let j=1;j<7*d;j++)K.add(L/(7*d)*j);for(let p of P)for(let j=0;j<p;j++){K.add(L/(14*p)*(14*j+1));K.add(L/(14*p)*(14*j+13))}let cuts=[...K].sort((a,b)=>a-b),D=2*L,counts={L,cells:cuts.length-1,safe:0,good:0,p0:0,dense:0,loss:0,coverUnsafe:0,safeCoverGood:0,allCover:0},per=E.map(()=>0),joint=E.map(()=>0);for(let i=1;i<cuts.length;i++){let t=cuts[i]+cuts[i-1],w=cuts[i]-cuts[i-1],mod=x=>(x%D+D)%D,ph=[...new Set(E.map(e=>mod(e*t)))].sort((a,b)=>a-b),g=ph.some((x,j)=>7*((ph[j+1]??D)-x)>D),s=P.every(p=>14*mod(p*t)>=D&&14*mod(p*t)<=13*D),cs=E.map(a=>E.reduce((m,b)=>m|1<<Math.floor(7*mod((b-a)*t)/D),0)===127);if(cs.every(Boolean)!==!g)throw Error("identity");if(cs[0])counts.p0+=w;if(!g)counts.dense+=w;if(!g&&cs.every(Boolean))counts.allCover+=w;if(s)counts.safe+=w;if(g&&s)counts.good+=w;if(s&&cs[0]&&g)counts.safeCoverGood+=w;if(!s&&cs[0])counts.coverUnsafe+=w;for(let j=0;j<E.length;j++)if(cs[j]){per[j]+=w;if(s)joint[j]+=w}}if(counts.good!==counts.safe-counts.p0+counts.coverUnsafe+counts.safeCoverGood)throw Error("slack");return {E,P,...counts,per,joint}}
let rows=0,cells=0;
for(let mask=0;mask<1<<10;mask++){
 const E=[0,...Array.from({length:10},(_,i)=>i+1).filter((_,i)=>mask>>i&1)];
 if(E.length<7)continue;
 let c=census(E,[1,2,3]); cells+=c.cells; rows++;
}
console.log(rows,cells,census([0,1,2,3,4,5,6,7],[1,3,5,7,9,11]));
```

The result tightens the exact S86g2 cover carrier without discharging the source's remaining uniform margin, finite discretization or Part-A hypotheses.
