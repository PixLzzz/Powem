import { DropzoneDirective } from './dropzone.directive';

describe('DropzoneDirective', () => {
  const event = (files: any = []) => ({ preventDefault: vi.fn(), dataTransfer: { files } });

  it('emits the dropped files and stops hovering', () => {
    const directive = new DropzoneDirective();
    const dropped: any[] = [];
    const hovered: boolean[] = [];
    directive.dropped.subscribe(f => dropped.push(f));
    directive.hovered.subscribe(h => hovered.push(h));

    const files = ['a.pdf'];
    const e = event(files);
    directive.onDrop(e);

    expect(e.preventDefault).toHaveBeenCalled();
    expect(dropped).toEqual([files]);
    expect(hovered).toEqual([false]);
  });

  it('reports hovering on drag over and leave', () => {
    const directive = new DropzoneDirective();
    const hovered: boolean[] = [];
    directive.hovered.subscribe(h => hovered.push(h));
    directive.onDragOver(event());
    directive.onDragLeave(event());
    expect(hovered).toEqual([true, false]);
  });
});
