# Reflected multi-block aliases at X=10^7

Independently replay the [new reflected suffix family](https://app.slack.com/archives/C0CR5PHT4LR/p1798300831453649) against the exact C5 height formula. For k=4,8,12,16 generate baseline suffixes d=2(2^k−1)/5,r=3(2^k−1)/5, toggle the prescribed d positions congruent to 0 or 2 mod 4 and compensate at reversed r positions. In each case enumerate positive u,v with 120*2^k*u*v<=10^7. Retain parity triples satisfying u_mod2+v_mod2−1+topToggle−bottomToggle=0. Verify both literal center evaluations of (2^k*u+d,v) and (u,2^k*v+r) coincide and are <=10^7. Each generated unordered address pair is unique because k is its dyadic U-band lag, and at fixed k it determines u,v,d,r.

Exact table (lag : all edges, baseline edges, preserve shifted product, preserve plain UV):
4 : 39010,19513,19513,20
8 : 4617,769,777,5
12 : 484,20,23,1
16 : 0,0,0,0

Overall 44111 edges land on 38035 target centers. At lag four the full family supplies 39010 of the 67924 observed cross-band address pairs; exactly 19497 of the new edges change the shifted product. At lag eight there are 3840 shifted-product changes; at lag twelve 461. Thus the earlier product-changing collision pile includes verified exact aliases, not just arithmetic near misses. Edge counts should not be subtracted as if they were the number of redundant addresses: the equality graph may share endpoint vertices.
## Exact simultaneous four-bit quotient through 10^8

Independently replay the [adjacent-sum cut rule](https://app.slack.com/archives/C0CR5PHT4LR/p1798300879896159). At each positive address, peel trailing U nibbles 6/7 (decode as nibble−6) and V nibbles 9/8 (decode as 9−nibble), leaving each root positive. Combine reversed peeled U list and the directly peeled V list between endpoint bits rootU mod 2 and 1−rootV mod 2. The cut is the number of U nibbles. Remove the address exactly when its adjacent sum has occurred at an earlier cut. For every removal, reconstruct the earlier address and check its literal H agrees.

Of 10,473,079 physical addresses, remove 522,301, leaving 9,950,778. Removals at word lengths 1,2,3,4: 422021,87650,11772,858. All 522301 checked equalities hold; lower-center coverage is unchanged. At this finite height the forced loss is about 4.987%; the asymptotic 232/3585 is a distinct claim. The longer suffix relations generate additional edges and have not been completely quotiented here.
