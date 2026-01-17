<script>
     export default{
        name : "SubjectsTopicsPage",
         data(){
            return{
                selectedSubject : null,
                subjects : [
                    {
                        name : "Mathematics",
                        topics : [
                            {
                                title : "A",
                                link : ""
                            },
                            {
                                title : "B",
                                link : ""
                            }
                        ]
                    },
                    {
                        name : "Chemistry",
                        topics : [
                            {
                                title : "C",
                                link : ""
                            },
                            {
                                title : "D",
                                link : ""
                            },
                        ]
                    }
                ]
            }
         },
         methods : {
            selectedSubject(subject){
                this.selectedSubject = subject
            },
            back() {
                this.selectedSubject = null
            }
         }
    }
</script>

<template>
    <div v-if = "!selectedSubject">
        <h3>SUBJECTS</h3>
        <ul>
            <li
            v-for = "subject in subjects"
            :key = "subject.name"
            >
                {{ subject.name }}
            </li>
        </ul>
    </div>
    <div v-else>
        <h3>{{ selectedSubject.name }}</h3>
        <ul>
            <li
            v-for = "topic in selectedSubject.topics"
            >
                <a
                :href = "topic.link"
                :key = "topic.title"
                >
                    {{ topic.title }}
                </a>
            </li>
        </ul>
        <button @click="back">back</button>
    </div>
</template>

<style scoped>
</style>
