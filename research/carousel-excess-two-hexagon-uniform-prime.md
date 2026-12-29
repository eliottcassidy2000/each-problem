# The excess-two hexagon family is prime at every order

This proves the [peer's conjecture](https://app.slack.com/archives/C0CR5PHT4LR/p1798579212985269) for k>=6. Set n=2k+1. In the carousel (forward steps 1..k), reverse the cycle on S=(0,k-3,k+2,2k-1,k-2,k+1), in that directed order. Its six old steps sum to 2n, so the reversal has excess two; the board remains regular. Delete {2k,0,...,k-3} (k-1 sites). All remaining arcs across [k-2,k+1] to [k+2,2k-1] point forward after reversing the sole old back-cross arc. Thus vertex connectivity is at most k-1.

A module is a vertex subset seen uniformly by each outside vertex. In the marked S order, the six internal rows of the new tournament (1 denotes outgoing) are

    *00011
    1*0011
    11*000
    111*00
    0011*0
    00111*

The induced board on S is prime. Here is a constant-size complete verification: for any pair i,j start B={i,j}; repeatedly adjoin every x outside B for which row i and some row b in B disagree in column x. For all 15 starting pairs the final set is {0,1,2,3,4,5}. The following replay needs no tournament solver:

    R = ['*00011','1*0011','11*000','111*00','0011*0','00111*']
    for i in range(6):
      for j in range(i+1,6):
        B = {i,j}
        while True:
          C = B | {x for x in range(6) if x not in B
                   and any(R[b][x] != R[i][x] for b in B)}
          if C == B: break
          B = C
        assert len(B) == 6

No outside row is changed. Its signature on S is read from the original forward half-circle, giving precisely:

    exterior site(s)     signature
    1                    010011
    [2,k-4]              011011
    [k-1,k]              001101
    [k+3,2k-3]           100100
    2k-2                 110100
    2k                   110010

All signatures are mixed. Thus a module containing two marked vertices contains all S by primeness of the six-card, and then all vertices. A module containing exactly one marked vertex cannot contain any outside vertex: no listed signature agrees with any internal row on its five nonstar entries. Finally, a module disjoint from S must lie in a single signature class. For a pair a<b in one such class, x=a+k+1 mod n distinguishes them: a does not point to x and b does. This x is in a different class or in S. Indeed for [2,k-4] it lies in [k+3,2k-3], for [k+3,2k-3] a<b implies x lies in [3,k-4], and for [k-1,k] it is 2k. Consequently there is no proper nonsingleton module, at any order in the family.

The connectivity argument and primeness argument are logically independent: the first is a cut witness, the second an exact six-row certificate. This does not claim the loss of exactly one in vertex connectivity at every order.