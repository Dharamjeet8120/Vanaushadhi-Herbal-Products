package com.vanaushadhi.service;

import java.util.List;
import java.util.NoSuchElementException;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.vanaushadhi.dto.ContentRequestDTO;
import com.vanaushadhi.entity.ContentItem;
import com.vanaushadhi.entity.ContentType;
import com.vanaushadhi.repository.ContentItemRepository;

@Service
public class ContentService {

    private final ContentItemRepository repo;

    public ContentService(ContentItemRepository repo) {
        this.repo = repo;
    }

    /** Website: sirf active, order ke saath */
    public List<ContentItem> publicList(ContentType type) {
        return repo.findByTypeAndActiveTrueOrderBySortOrderAscIdAsc(type);
    }

    public List<ContentItem> adminList(ContentType type) {
        return repo.findByTypeOrderBySortOrderAscIdAsc(type);
    }

    public ContentItem create(ContentRequestDTO d) {
        ContentItem c = new ContentItem();
        c.setType(d.getType());
        apply(c, d);
        if (d.getSortOrder() == null) {
            c.setSortOrder(repo.findByTypeOrderBySortOrderAscIdAsc(d.getType()).stream()
                    .map(ContentItem::getSortOrder).filter(v -> v != null)
                    .max(Integer::compare).orElse(0) + 1);
        }
        return repo.save(c);
    }

    public ContentItem update(Long id, ContentRequestDTO d) {
        ContentItem c = get(id);
        apply(c, d);
        return repo.save(c);
    }

    public void delete(Long id) {
        repo.delete(get(id));
    }

    /** ids ke order mein sortOrder 1, 2, 3... */
    @Transactional
    public List<ContentItem> reorder(List<Long> ids) {
        ContentType type = null;
        for (int i = 0; i < ids.size(); i++) {
            ContentItem c = get(ids.get(i));
            if (type == null) type = c.getType();
            c.setSortOrder(i + 1);
            repo.save(c);
        }
        return type == null ? List.of() : adminList(type);
    }

    public ContentItem get(Long id) {
        return repo.findById(id).orElseThrow(() -> new NoSuchElementException("Content not found"));
    }

    private void apply(ContentItem c, ContentRequestDTO d) {
        c.setTitle(d.getTitle().trim());
        c.setBody(SlugUtil.clean(d.getBody()));
        c.setGroupName(SlugUtil.clean(d.getGroupName()));
        c.setImageUrl(SlugUtil.clean(d.getImageUrl()));
        if (d.getSortOrder() != null) c.setSortOrder(d.getSortOrder());
        c.setActive(d.getActive() == null || d.getActive());
    }
}
