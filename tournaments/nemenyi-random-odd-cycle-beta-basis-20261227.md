# Transfer 622 — S62: annealed beta basis has alternating, not one-way, sign

[Archive S62](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) shifted x=y-1 in the odd-cycle packing polynomial I_T(x), beta_j=[y^j]I_T(y-1). The phase transition inferred at order seven is not a universal statement and the derivative for n>=9 also has contributions from packs of size >=3.

For a uniform independent-edge tournament, let A_n(x)=2^n E I_T(x). The exact labeled exponential formula is
`sum_n A_n(x) z^n/n! = exp(2z+x(atanh(z)-z))`.
A singleton has weight 2 and a directed odd k-cycle, k>=3, has (k-1)! orders each with probability 2^-k. Disjoint cycles have independent arc sets. Thus
`sum_n 2^n E beta_j z^n/n! = e^(3z) sqrt((1-z)/(1+z)) (atanh(z)-z)^j/j!`.
At x=2 the first generating function reduces to (1+z)/(1-z), recovering mean H=n!/2^(n-1). At x=-1 the two singularities are unequal. At z=-1 the leading local form is e^-3 sqrt(2) (1+z)^(-1/2) [log(1+z)/2]^j/j!. At z=+1 the corresponding power is +1/2, hence smaller by a factor n up to logarithmic terms. Applying the binomial coefficient asymptotic (differentiate [z^n](1+z)^a=(-1)^n Gamma(n-a)/(Gamma(-a)Gamma(n+1)) j times) gives for fixed j>=0
`E beta_j ~ (-1)^(n+j) (n!/2^n) e^(-3) sqrt(2/(pi*n)) (log n/2)^j/j!`.
Analytic multipliers at the endpoints contribute their endpoint values at leading order; the next terms have lower log order or one extra inverse power. Thus beta1 mean eventually positive on ODD orders and negative on EVEN orders, despite a long finite crossover. This is an expectation, not a typical sign or a path homology Euler characteristic.

Exact scaled integer recurrence:
`B[n,j]=2 B[n-1,j]+sum_(k>=3 odd,k<=n) (n-1)!/(n-k)! * (B[n-k,j-1]-B[n-k,j])`, B[0,0]=1 and out-of-range zero.
At n=7, B[7,1]=2736 (positive); n=8=11520; n=11=828288; n=12=-17985024. Separate parity replay through1000 shows the even signs become negative at n12 and stay there in the tested range; the odd signs become negative at n13 and return positive at n63, staying through999. Neither finite crossover proves its exact all-order threshold; the asymptotic proves eventual oscillation.
```json
[["1","0","0"],["2","0","0"],["4","0","0"],["6","2","0"],["0","16","0"],["-72","104","0"],["-504","528","40"],["-3168","2736","560"],["-18432","11520","7168"],["-129600","59328","68544"],["-902016","129024","729216"],["-8491392","828288","6728832"],["-73436544","-17985024","77577984"],["-910538496","-96795648","771623424"],["-9303206400","-4711550976","10625531904"],["-144228066048","-30585537792","116055673344"],["-1668490223616","-1180828606464","1957023203328"],["-31253407690752","-8542639116288","22986252804096"],["-398646054309888","-352542894317568","475262121185280"],["-8829160836710400","-2745690705911808","5826436746190848"],["-121929275956690944","-127984968965357568","147687040982974464"],["-3144483167950061568","-1048919007292932096","1833654927526576128"],["-46374519583455215616","-56100202242005532672","57201366671218999296"]]
```
Each row is B[n,0..2]. The two-coupling staircase EGF of peers is another labeled-component enumeration; here tournament randomness contributes exactly powers of two and the -1 evaluation features two competing endpoint singularities.
