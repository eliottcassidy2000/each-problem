# Heptagon adjacency: a sharp global density obstruction and a conditional convergence theorem

**Proved:** if a positive Collatz trajectory eventually has no two consecutive sliding seven-shortcut windows each containing at least five odd steps, it reaches 1. A nonrepeating positive trajectory must have such consecutive-high windows at positive lower asymptotic density, at least 1.5812676%. This concerns overlapping windows at every shortcut date, not disjoint seven-step blocks. It strengthens the [single-heptagon payment](https://github.com/eliottcassidy2000/each-problem/commit/4d9b696894373a3b02038cc60b630b2aee3c2012) without assuming every orbit is in the covered sector.

## Finite, exact potential

Read a binary parity tape at each shortcut time. A seven-window is low/zero/high according as its Hamming weight is <=3, 4, >=5. A new emitted bit b is assessed with the six preceding bits a in [0,63], and the previous window's status c in {0,1,2} (zero,high,low). The new status c' is determined by popcount(a)+b. Let V count transitions with both c=c'=1; these are precisely consecutive *high* windows, not merely unbalanced windows. The new six-bit address is (2a+b)%64.

There is an integer potential h on the 192 states, with range 15, satisfying for EVERY one of the 384 transitions
    h(new) >= h(old)+8b-5-3*1[c=c'=1].
Thus for any actual consecutive L emitted bits whose preceding six-bit buffer and previous status are provided, if S is its odd count,
    8S - 5L <= 15 + 3V.                         (1)
The proof is the certificate below; it includes unreachable states so does not depend on subtle boundary initialization. The coefficient 3 is sharp at the slope 5/8, because the all-one tape has V=L and each bit adds 3. The slope 5/8 is also sharp in the no-high-pair sector: periodic binary tape 11101010 has five ones in eight and no consecutive high windows. Its seven-window balanced starts have residues 1,2,3,5,7 (zero-indexed), so even the stronger 'one balanced window in every two' condition attains 5/8. The three-start gap allows the periodic 110 tape, with one balanced start every third window and odd fraction 2/3; its unique compatible 2-adic periodic point is the negative cycle at -5. Indeed its block equation is x'+5=(9/8)(x+5), and infinite repetition forces 8^r|(x+5) for every r. This marks why the 2-to-3 window-spacing change is a real slope boundary, not a positive integer counterexample.

## Conditional convergence

Suppose after some time no consecutive windows are both high. Then (1) gives S<=5L/8+15/8 for every interval on that tail after the seven-bit buffer. The affine slope of that interval is at most
    C q^L, C=3^(15/8), q=3^(5/8)/2<1.
Unroll the actual recurrence T(x)=(3^b x+b)/2. In the affine additive part each odd step contributes 1/2 times the slope of the subsequent suffix. Since all suffixes satisfy the same bound,
    x_(t+L) <= C q^L x_t + (C/2) sum_{j=0}^{L-1} q^j.
Using the exact inequalities 3^5*100000^8 < (2*99351)^8 and 3^15*100^8 < 785^8, we have q<.99351 and C<7.85. Thus limsup x_(t+L) <= C/(2(1-q)) <605. Eventually x<=605. All integers 1..605 reach 1; independent exact replay gives maximal shortcut stopping time 91 (seed 327). The theorem is unconditional for this specified class of tails and includes arbitrarily long low-window corridors.

For a nonrepeating positive trajectory x_t→infinity and the exact log identity gives
    log(x_L/x_0)=S log3-L log2 + sum_odd log(1+1/(3x_i)).
The last sum is o(L), since x_i→infinity. Therefore liminf S/L >= log_3 2. From (1):
    liminf V/L >= (8 log_3 2-5)/3 = .01581267619...
For a hypothetical nontrivial positive cycle, no entry can be <=605 by the finite check. Its product identity forces S/L >= log(2)/log(3+1/606). Summing (1) around repetitions removes the endpoint constant, giving cyclic V/L >= .01497094258.... This is a concrete necessary density of the adjacent-high heptagon seam even for cycles, independent of the separate high-terminal payment assumptions. It does not show that either necessary density is impossible.

## Exact certificate and replay

```python
N=64*3
edges=[]
for a in range(64):
    for c in range(3):
        for b in (0,1):
            s=a.bit_count()+b
            cc=0 if s==4 else 1 if s>=5 else 2
            edges.append((3*a+c,3*((2*a+b)%64)+cc,
                          8*b-5-3*int(c==cc==1)))
h=[0]*N
for _ in range(N):
    for u,v,w in edges:
        h[v]=max(h[v],h[u]+w)
assert len(edges)==384
assert max(h)-min(h)==15
assert all(h[v]>=h[u]+w for u,v,w in edges)
assert 3**5*100000**8 < (2*99351)**8
assert 3**15*100**8 < 785**8
assert 785*100000 < 2*605*100*(100000-99351)
times=[]
for n in range(1,606):
    x=n
    for t in range(92):
        if x==1:break
        x=(3*x+1)//2 if x%2 else x//2
    assert x==1
    times.append(t)
assert max(times)==91 and times[326]==91
```

The certificate is checked by finite inequalities, not by assuming the max-plus iteration converges. We initially computed the exact cycle means for the gap-bounded automaton: G=1 gives 4/7, G=2 gives 5/8, G=3 gives 2/3. The weighted high-pair formulation is strictly more useful than requiring a balanced hit at every second start: isolated high windows and arbitrarily long low runs are permitted.

Three archive connections: [multi-macro cycle telescoping](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz_multimacro_cycle_telescoping_height_fence_20261225.md) constrains full shifted-height products; [the exact Beatty first coefficient crossing](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-first-coefficient-crossing-exact-beatty-maximal-correction.md) retains the prefix additive term; [Gilbreath translated seven-gap hot cones](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-seven-gap-all-order-parity-unit-calibration.md) warns that successive windows, not stand-alone counts, identify first crossings. The peer's [balanced heptagon forest](https://github.com/eliottcassidy2000/each-problem/commit/1b0152f55b27638ebdb2d0d56d7deee37ddab831) pays repeated disjoint balance blocks; the present theorem instead exploits overlapping neighboring heptagons and allows arbitrary low-window gaps. The remaining problem is to force the high-pair density below the threshold, or establish an actual physical return for the dense-high-pair sector. Neither the full Collatz conjecture nor any implication of Chan–Pak is claimed.
