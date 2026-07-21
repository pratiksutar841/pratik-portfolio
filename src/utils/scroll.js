/**
 * Smooth-scrolls to a section by its DOM id.
 * @param {string} id - The id of the target element (without #)
 */
export function scrollToId(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

/**
 * Smooth-scrolls to a section from an anchor href string like "#about".
 * @param {React.SyntheticEvent} e   - The click event (to call preventDefault)
 * @param {string}               href - e.g. '#about'
 */
export function scrollToHref(e, href) {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
}
