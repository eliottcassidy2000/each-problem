# Even determinant obstructs an individual seam, not a bank of seams

[Archived handoff](https://github.com/eliottcassidy2000/math/commit/e63062ab45e47a64f588194c3f04b689a516be00), THM-4879 with the MISTAKE-717 audit repairs. For the specified invariant two-dimensional seam plane every induced integer linear transfer has even determinant. The source’s order-eight coverage failure uses the sharper cone-counting condition, not that parity fact alone.

**A separate necessary test.** Reduce a proposed affine finite bank on that invariant plane modulo two. Each transfer has image of size at most two in the four-element plane; rank-zero transfers hit just one cell. To cover all four target cells, a two-transfer bank must use two disjoint affine lines, hence parallel lines with distinct offsets. If the lines intersect they cover at most three cells, regardless of the integer heights inside them. Thus before measuring density for a two-recipe bank, record each image direction and offset. More than two recipes can cover the four cells without parallelism, and passing this test does not guarantee a coset-aligned cone cover at any finer level.

Keep the plane assumption: none of this excludes transitions that leave that marked seam plane, nor is it a new exclusion from the unrestricted Hamilton-path spectrum.
