# MARDE animation plan and implementation prompt

The logo push is the site's signature entrance. Give the next two animations to the visitor who wants to understand the outdoor handoff. Keep the CARES figures, roadmap and research copy steady.

## First pass

1. **Draw the outdoor route.** When the homepage illustration is visible and the logo panel has cleared, reveal the red route from curb to gate once over roughly 700 ms. The line is already baked into the two responsive WebPs. Mask and reveal that line in register with the approved drawing. Check the endpoint at both image sizes. Keep the street still and retain the complete illustration as the static fallback.
2. **Connect the workflow marker to its explanation.** On Technology, keep the existing traveling marker. On step selection, update the selected control immediately and crossfade the corresponding detail over roughly 150 ms as the marker arrives. Reserve enough space for each step at the current width. Rapid selections and keyboard input should always finish on the most recently selected step.

## Follow-up options

3. **Nexus authorization.** In the concept demo, trace a single operator-to-action line when Human authorization is selected. Stop at the approval point. Keep the caption clear that a person must authorize the action.
4. **Mobile menu.** Give the panel a short upward entrance of about 180 ms. Apply focus management as soon as the menu opens. Escape should close it immediately and return focus to the trigger.
5. **Contact confirmation.** After a successful submission, fade in the existing confirmation over about 150 ms. Preserve the existing success route and announcement. Leave validation and network errors steady, with entered values available for correction.

## Copy-ready Codex prompt

> Implement the first pass in this document on MARDE's existing codex/response-design branch. Deliver the homepage route reveal and Technology workflow crossfade together for local review. Leave the three follow-up options for a later decision.
>
> Read the project instructions and inspect the current illustration layers, logo intro, workflow component and motion styles. Reuse the approved artwork, existing components and browser animation primitives. Preserve the model-free homepage, company claims, fragment links and native scrolling. Keep headings, controls and static content available immediately. Show the final visual state whenever reduced motion is enabled, including if the preference changes mid-animation. Keep the route visible without JavaScript.
>
> Verify Home and Technology at 1440, 1024, 768, 390 and 360 pixels. Exercise keyboard selection, rapid step changes, navigation back to Home and reduced motion. Check that the line ends at the gate and the workflow controls stay in place. Run lint, the production build, export verification and relevant browser and accessibility tests. Provide a local preview and short desktop and mobile captures that show the motion. Report actual test results. Commit and push the verified changes to the redesign branch. Production deployment requires separate approval.
