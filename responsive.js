const chapterDirectory = document.querySelector('.chapter-directory');
const compactCourseLayout = matchMedia('(max-width: 800px)');
function updateDirectoryLayout() {
 chapterDirectory.open = !compactCourseLayout.matches;
}
compactCourseLayout.addEventListener('change', updateDirectoryLayout);
updateDirectoryLayout();
document.getElementById('navigation').addEventListener('click', event => {
 if (compactCourseLayout.matches && event.target.closest('button')) chapterDirectory.open = false;
});
