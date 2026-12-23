# Exact rescaling portrait of the old residual class

Rotation 3600, stable ID opus:2026-07-10:S206. Source [assembly commit](https://github.com/eliottcassidy2000/math/commit/58fb103fd92638e04224a7b86a271abc74d28cc4). That commit's snapshot also contains parts of successor S207; the actual S206 proof is [LRCPrimitiveAssembly.lean at the pinned snapshot](https://github.com/eliottcassidy2000/math/blob/58fb103fd92638e04224a7b86a271abc74d28cc4/04-computation/lean/TournamentH7/TournamentH7/LRCPrimitiveAssembly.lean), with the earlier [primitive peel](https://github.com/eliottcassidy2000/each-problem/commit/002d768e4c255b66eceb11f147b199b5362cd46d) and the [S127 zero-measure residual correction](https://github.com/eliottcassidy2000/each-problem/commit/0d161bd0e6d4d254224a98d7c549fc61e65236eb). Credit the historical primitive assembly: divide gcd BEFORE testing the residual branches, then transfer a closed witness back by scaling. We characterize exactly how the old guard class depends on the scale, and census all its cores arising from the old small window. This is not a proof of the primitive positivity floor and not a new Lean compilation.

## 1. Guard invariance versus arithmetic entry

Restrict to positive 13 distinct speeds w with gcd1; write v=d w, d positive integer, m=min w, M=max w, g=min adjacent gap. The source's residual guard list has the following exact scale behavior.

- Positivity, distinctness, scale gap M>13m, and no dominant speed (M≤13·second-largest) are scale invariant.
- No detuned harmonic is equivalent to gcd of every deletion of one speed being the full tuple gcd. It is scale invariant: all these gcds multiply by d.
- The condition "every common residue is a zero residue" is equivalent to gcd of all pair differences dividing every speed. Again both sides multiply by d, so invariant. For primitive w the condition is exactly gcd differences=1.
- The old window condition is d M≥23.
- Covering every q=2,...,14 depends exactly on the **divisor support of the primitive core**. For each q, some q|d w_i iff some q/gcd(q,d)|w_i. Thus if C(w)={a≤14 that divide some core speed} includes1, covering is equivalent to {q/gcd(q,d):2≤q≤14} ⊆ C(w). This depends only on gcd(d,L0), L0=lcm(2,...,14)=360360.

In particular covering is not scale invariant. Every fixed core enters it at d=L0 regardless of its own original divisibility. The least scale d≥2 passing this test can be found just among divisors d≥2 of L0 in increasing order: any other integer has the same gcd-test outcome as its gcd with L0, which is smaller; if that gcd is1 then the core already covers all q and scale2 works. The window condition may instead require a larger representative of the same gcd class if M<12, but this cannot happen for thirteen distinct positive speeds. We therefore obtain exact finite divisor banks, not a numerical guess that "large scale decorrelates".

## 2. Complete coarse-decomposition scale test

This is the one residual guard that is not manifestly invariant. Let the source's coarse scale be the positive integer H, with v_i=H k_i+a_i, |a_i|≤H/182, k_i nonzero integers, and at most 12 distinct k_i. Put ell=H/d>0. Since v positive, necessarily k_i≥1. Because some pair of distinct speeds shares a coarse k-value, d g≤2H/182, giving ell≥91g. Applying the constraint to min speed gives d m≥H(1−1/182), hence ell≤182m/181.

In particular if m≤90g then **no scale d ever admits a coarse decomposition**. The integer bound L on a_i is not a further obstruction: if H and d w_i are integers, then their difference from H k_i is automatically integral.

In general, for each positive integer vector k with a repeated entry, form the closed rational interval

    I_k = [91g,182m/181] intersect ∩_i [182w_i/(182k_i+1), 182w_i/(182k_i−1)].

Only finitely many k need examination, since ell≥91g implies k_i≤w_i/(91g)+1/182. The exact coarse guard fails for a scale d iff some d I_k contains a positive integer H. Equivalently ceil(d·left)≤floor(d·right), with nonempty I_k. There is no approximation error in either direction.

This gives the following complete trichotomy for a fixed core satisfying all scale-invariant guards.

1. If some I_k has positive width, sufficiently large d automatically have a coarse decomposition (e.g. d≥ceil(1/width)), so the old residual scale set is finite, explicitly decidable.
2. If every nonempty I_k is a rational singleton, each one with reduced denominator b excludes precisely d multiples of b. The residual scale pattern after the window entry is exactly periodic (period dividing lcm(L0, all such b)).
3. If no I_k is nonempty, the old residual scales are precisely the periodic covering bank after the window entry. In particular this class is nonempty and has infinitely many admissible d, since every multiple of L0 covers all q.

Thus the rescaling portrait for any fixed core is a finite rational/divisor computation, eventual periodicity or extinction. This supplies the exact bookkeeping behind the old nonprimitive branch. It also shows why observing only mu(v) cannot recover whether the scaled family reaches the old residual: mu(d w)=mu(w) all along a potentially highly nontrivial scale-admission pattern.

## 3. All old small-window cores entering the residual by scaling

Consider every 13-set w⊆[1,22] containing1 and with max≥14. There are choose(21,12)−1=293,929. All satisfy the scale-invariant guards:

- ratio>13 immediately; compressed because the second-largest is at least12, and max≤22;
- deleting any speed except 1 leaves1; deleting1 leaves twelve integers in [2,22], too many to share a gcd≥2 (there are at most11 even numbers, and fewer for other divisors);
- no common nonzero residue: a fixed class modulo any integer d≥2 contains at most11 numbers in [1,22], too few for thirteen;
- min1 and minimum gap≥1 make coarse impossible at every scale by §2.

Every one therefore has an infinite exact periodic family of old residual dilates. The least scale d≥2 is governed solely by the divisor support. Exhaustive exact core census gives:

- 87,591 enter already at d=2.
- 61,946 first enter at d=26; 18,669 at d=22; 17,469 at d=13; 14,442 at d=6; 14,247 at d=3.
- **The maximum of the least entry scales is 3003=3·7·11·13**, attained by exactly14 primitive cores. For example {1,2,3,4,5,6,8,10,12,15,16,17,19}. Of those fourteen, 12 have missing divisor set {7,9,11,13,14}, one additionally misses12, and one instead has missing set {6,7,11,12,13,14}. The explicit finite divisor-test rule in §1 certifies each minimum. Many scale families enter at much later multiples than the source example d=2, despite their small primitive height.

### Exact measure spectrum of those 293,929 primitive cores

The smallest measure is exactly **1/980**, attained UNIQUELY by the source's own example

    {1,2,3,4,5,6,7,8,9,11,12,13,20}.

So the historical S205/S206 example is not merely a low random sample: it is the actual optimum over the entire small-window primitive scale-gap core class. The next mass level is 1/364 (two cores), followed by 37/9044 (two), 5/924 (one), 223/35112 (one). There are 253,037 distinct measure values. All positive, as expected by the prior [strict classification through80](https://github.com/eliottcassidy2000/each-problem/commit/0d161bd0e6d4d254224a98d7c549fc61e65236eb). Minimum by exact max-height14..22:

    7/858, 7/858, 7/858, 1/364, 7/858, 37/9044, 1/980, 223/35112, 7/858.

This rigorously corrects the source's unsupported extrapolation that the finite ≤22 census provides a sequence tending to zero. Its entire relevant measure spectrum is bounded below by 1/980. It is the known tight GW core at height24, rather than a sequence in this smaller finite census, which provides a genuine zero-measure old residual via dilation. The primitive peel is still absolutely justified; the reason is now exact.

### Exact replay, shared endpoint grid

Use L=14*lcm(1,...,22)=3,259,095,840. Enumerate all bad-arc endpoints for speeds1..22 on half-period [0,1/2], form each consecutive cell, compute its literal danger mask by exact modular midpoint, and combine weight 2*cell length for identical masks. There are 208 distinct masks. For an actual core, sum weights of all disjoint danger masks. No rounded area, random samples or inference from closed-set nonemptiness. Coverage is separately evaluated using the exact divisor condition. Full replay code (C++17):

```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
int main(){const int N=22;long long L=1;for(int v=1;v<=N;v++)L=lcm(L,(long long)v);L*=14;
set<long long> knots{0,L/2};for(int v=1;v<=N;v++)for(int j=0;j<v;j++)for(int b:{1,13}){long long k=(14*j+b)*(L/(14*v));if(0<k && k<L/2)knots.insert(k);}
vector<long long>x(knots.begin(),knots.end());map<U,long long> M;
for(int i=1;i<(int)x.size();i++){long long m=x[i]+x[i-1];U bad=0;for(int v=1;v<=N;v++){long long r=(m*v)%(2*L);if(14*r<2*L||14*r>26*L)bad|=1ULL<<(v-1);}M[bad]+=2*(x[i]-x[i-1]);}
vector<pair<U,long long>> masks(M.begin(),M.end());const int T=360360;vector<pair<int,int>> req;for(int d=2;d<=T;d++)if(T%d==0){int bits=0;for(int q=2;q<=14;q++)bits|=1<<(q/gcd(d,q));req.push_back({d,bits});}
map<int,long long> hist;map<long long,long long> mm;vector<U> best;long long lo=L,total=0;map<int,pair<long long,U>> height;
for(U S=1;S<(1ULL<<N);S+=2){if(__builtin_popcountll(S)!=13)continue;int mx=64-__builtin_clzll(S);if(mx<=13)continue;total++;
 long long z=0;for(auto [b,w]:masks)if(!(b&S))z+=w;
 mm[z]++;if(z<lo){lo=z;best.clear();}if(z==lo)best.push_back(S);
 if(!height.count(mx)||height[mx].first>z)height[mx]={z,S};
 int cov=0;for(int q=1;q<=14;q++)for(int p=q;p<=N;p+=q)if(S>>(p-1)&1){cov|=1<<q;break;}
 for(auto [d,b]:req)if((cov&b)==b){hist[d]++;break;}
}
cout<<"total "<<total<<" denom "<<L<<" patterns "<<masks.size()<<" min "<<lo<<"/"<<L<<" exact "<<lo/gcd(lo,L)<<"/"<<L/gcd(lo,L)<<" ties "<<best.size()<<"\n";
for(U s:best){for(int i=1;i<=N;i++)if(s>>(i-1)&1)cout<<i<<",";cout<<"\n";}
cout<<"distinct mu "<<mm.size()<<" first 10 ";int c=0;for(auto [a,b]:mm){cout<<a/gcd(a,L)<<"/"<<L/gcd(a,L)<<":"<<b<<" ";if(++c==10)break;}cout<<"\n";
for(auto [d,k]:hist)cout<<"d "<<d<<" count "<<k<<"\n";
for(auto [m,z]:height){cout<<"height "<<m<<" min "<<z.first/gcd(z.first,L)<<"/"<<L/gcd(z.first,L)<<" set ";for(int i=1;i<=N;i++)if(z.second>>(i-1)&1)cout<<i<<",";cout<<"\n";}
}

```

This tests all 293,929 cores and all candidate entry divisors (up to L0). The code's strict inequality at the midpoint is correct for measure, since endpoints have zero measure. This census is for min1, max14..22; it does not enumerate arbitrary cores or establish a positive floor on the primitive residual.

## Three archive bridges and peer

- [Heat-shell conductor inversion](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/heat-shell-conductor-inversion/README.md): a growing lattice hides unreduced sizes from the reduced spectral signature. Mu here deliberately forgets the dilation, while exact covering and coarse interval admission retain it. The numerical inverse is different, but this is an actual same-measure varying-guard obstruction.
- [Erdős S56 Jacobsthal-to-primorial minimal order](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s56-jacobsthal-interval-to-primorial-minimum.md): prime costs for an exact nonunit interval. Here minimizing gcd(d,L0) subject to the named covering divisors gives another literal finite prime-cost problem; the 3003 worst core has a separate mechanism, not a claimed identical primorial optimum.
- [3003 tent translation vs Collatz block census](https://github.com/eliottcassidy2000/numerology/blob/main/3003/README.md): our scale minimum 3003 is chosen by simultaneous divisibility. The mod-five tent has half-gap3003 at scale16016 (joint wheel/span optimization) and C(15,10)=3003 counts Collatz critical-block words. Could minimizing a parity-block realization scale give a comparably constrained divisor profile? These are separate counts and measures.
- [Peer Fermat S5992 complementary pair common-phase floor](https://github.com/eliottcassidy2000/each-problem/commit/ac3ce4ee311a8b447c1875e1d079cc90e1102707) explicitly retains the same physical phase on both sides; here the scale test similarly must use one actual integer H rather than independently rounded coarse coordinates. The exact interval intersection is the mechanism.
- [Peer S5912 finite digit-power inverse](https://github.com/eliottcassidy2000/each-problem/commit/ae53054632cf537eac6713e3bf85c1e20b2dc338) replaces an eventual claim by a finite shortest-residue compiler; this portrait gives the actual first entry and exact periodic tail of a fixed core rather than a limit-only assertion.

Next S207 claims decorrelation as max speed grows; the primitive requirement alone does not eliminate low-dimensional coupled limits, as proved in S205's sequel. The unbounded conjecture remains open.
