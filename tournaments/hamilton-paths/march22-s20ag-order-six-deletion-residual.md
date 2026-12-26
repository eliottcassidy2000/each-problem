# S20ag: the order-six residual uses pentagons, not spanning cycles

The [order-six extension in S20ag](https://github.com/eliottcassidy2000/math/commit/85b92d377e47a21f082c4ab2da93035c4a1f285e) proposes replacing the order-five Hamilton-cycle term by the order-six Hamilton-cycle term. At six vertices the odd-cycle packing expansion gives instead
`H=1+2(c3+c5)+4d2`,
where d2 counts unordered disjoint directed triangle pairs. Every pentagon omits a unique vertex. Every triangle survives precisely three vertex deletions. Consequently
`H=Σ_v H(T−v)−5−4c3+4d2`.
On a fixed score fiber c3 is constant. Conditional centering therefore gives the exact residual of the aggregate five-site deletion deck plus the centered disjoint triangle term. No order-six Hamilton-cycle count is used.

At seven vertices the same deletion-count principle still works after changing the charges: let c7 be the spanning directed 7-cycle count, and let d2 still count disjoint directed triangle pairs. A pair survives one deletion, while each pentagon survives two and each triangle survives four. Taking the order-six identities in sum and using the seven-site packing expansion gives
`H(T)= (Σ_v H(T−v)−5)/2 − 2c3+2c7+2d2`.
At seven sites disjoint pairs of odd cycles can still only be two triangles. The whole discrepancy between the half-deck and H is therefore a sum of an explicit score term, the full-support cycle count and a six-support overlap term. The formula works also for transitive boards (deck total 7). For n≥8 other support classes intervene, and one cannot keep just this coefficient list.

This is the same verification discipline as the Gilbreath first-hit mark: a raw aggregate remembers each witness with its support multiplicity, not once per deck slot. It gives a literal combinatorial bridge but no prime-adjacency inequality.