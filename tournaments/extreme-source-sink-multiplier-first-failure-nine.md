# S20t: the exponential two-boundary multiplier fails at order nine

[Source S20t](https://github.com/eliottcassidy2000/math/commit/f61e2d8c7f2ab13a73fadc72fc57dc3ce313221c), both messages read. Its conjectural factor 2^((n−1)/2)+1 for the extreme source/sink embedding agrees through n=7 but fails at n=9 even with the proposed Paley seven founder.

By the [exact port formula](https://github.com/eliottcassidy2000/each-problem/commit/f0431c70e2291aa77ed83dc1c2085b2a8078f8f7), H_ext=3H(I)+Σ_{nonempty proper S⊂I} H(I[S])H(I[I\S]). The ordered cover sum C2 captures an internal reversed connecting edge, hence cannot be replaced by simple insertions into old Hamilton paths.

Independent subset-DP replay for interval regular founders (m,H,C2,H_ext):
1,1,0,3;
3,3,6,15;
5,15,90,135;
7,175,1638,2163;
9,3267,43074,52875;
11,93027,1574958,1854039.
For the Paley seven founder with steps {1,2,4}, H=189, C2=1638, H_ext=2205, not 3213. The two seven-founders happen to match the cover sum while their Hamilton counts differ; the correction cannot be assumed a fixed multiple of H.

Replay compute end-path subset DP once, for each S sum over its endpoints to get H(S), then use complementary subset products. The exact identity holds at even orders too. No max-H recurrence or conclusion about all regular tournaments follows.
