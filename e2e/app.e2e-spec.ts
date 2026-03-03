import { RPGLIBTemplatePage } from './app.po';

describe('RPGLIB App', function () {
    let page: RPGLIBTemplatePage;

    beforeEach(() => {
        page = new RPGLIBTemplatePage();
    });

    it('should display message saying app works', () => {
        page.navigateTo();
        expect(page.getParagraphText()).toEqual('app works!');
    });
});
