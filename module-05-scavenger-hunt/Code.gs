// Helper: Checks if the signed-in user is listed in the TEACHER_EMAILS Script Property
function isTeacherUser() {
  const email = Session.getActiveUser().getEmail();
  if (!email) return false;

  const rawList = PropertiesService.getScriptProperties().getProperty('TEACHER_EMAILS') || '';
  const teacherList = rawList
    .split(',')
    .map(item => item.trim().toLowerCase())
    .filter(item => item !== '');

  return teacherList.includes(email.toLowerCase());
}

// Runs when anyone opens the web app URL
function doGet(e) {
  const page = e && e.parameter && e.parameter.page;
  const isTeacher = isTeacherUser();
  const baseUrl = ScriptApp.getService().getUrl();

  // If the URL ends with ?page=host, verify the user is a teacher
  if (page === 'host') {
    if (!isTeacher) {
      return HtmlService.createHtmlOutput(
        '<h2 style="font-family:sans-serif;padding:40px;">This page is for the teacher.</h2>'
      );
    }

    const template = HtmlService.createTemplateFromFile('Host');
    template.joinUrl = baseUrl;
    return template
      .evaluate()
      .setTitle('Scavenger Hunt - Teacher Host')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  }

  // Otherwise, show the student player page (with a host link if the user is a teacher)
  const template = HtmlService.createTemplateFromFile('Player');
  template.isTeacher = isTeacher;
  template.hostUrl = baseUrl + '?page=host';
  return template
    .evaluate()
    .setTitle('Scavenger Hunt')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// Lets HTML files pull in Styles.html using <?!= include('Styles') ?>
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}